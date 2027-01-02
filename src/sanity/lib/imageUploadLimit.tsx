import type {
  AssetSource,
  AssetSourceUploadFile,
  ImageValue,
  SchemaType,
  ValidationContext,
} from "sanity";

export const MAX_IMAGE_SIZE_MB = 3.5;
export const MAX_IMAGE_SIZE_BYTES = MAX_IMAGE_SIZE_MB * 1024 * 1024;
export const SQUOOSH_URL = "https://squoosh.app";

export interface ImageUploadRejection {
  id: string;
  fileName: string;
  sizeBytes: number;
}

type RejectionListener = (rejection: ImageUploadRejection) => void;

const rejectionListeners = new Set<RejectionListener>();
let rejectionCounter = 0;

export function formatSizeMb(bytes: number): string {
  return (bytes / (1024 * 1024)).toFixed(2);
}

export function isImageTooLarge(bytes: number): boolean {
  return bytes >= MAX_IMAGE_SIZE_BYTES;
}

export function getImageTooLargeMessage(
  bytes: number,
  fileName?: string
): string {
  const sizeLabel = formatSizeMb(bytes);
  const subject = fileName ? `"${fileName}" is ${sizeLabel} MB.` : `This image is ${sizeLabel} MB.`;
  return `${subject} Images must be under ${MAX_IMAGE_SIZE_MB} MB. Shrink it at squoosh.app before uploading.`;
}

export function notifyImageUploadError(rejection: ImageUploadRejection): void {
  for (const listener of rejectionListeners) {
    listener(rejection);
  }
}

export function subscribeImageUploadError(
  listener: RejectionListener
): () => void {
  rejectionListeners.add(listener);
  return () => {
    rejectionListeners.delete(listener);
  };
}

export const imageUploadDescription = (
  <>
    Must be under {MAX_IMAGE_SIZE_MB} MB. Use{" "}
    <a
      href={SQUOOSH_URL}
      target="_blank"
      rel="noopener noreferrer"
      style={{ textDecoration: "underline", color: "inherit" }}
    >
      squoosh.app
    </a>{" "}
    to shrink larger pictures before uploading.
  </>
);

export const galleryUploadDescription = (
  <>
    Images must be under {MAX_IMAGE_SIZE_MB} MB. Use{" "}
    <a
      href={SQUOOSH_URL}
      target="_blank"
      rel="noopener noreferrer"
      style={{ textDecoration: "underline", color: "inherit" }}
    >
      squoosh.app
    </a>{" "}
    to shrink larger pictures before uploading.
  </>
);

export async function validateImageMaxSize(
  value: ImageValue | undefined,
  context: ValidationContext
): Promise<true | string> {
  const assetRef = value?.asset?._ref;
  if (!assetRef) return true;

  const client = context.getClient({ apiVersion: "2025-02-19" });
  const size = await client.fetch<number | null>("*[_id == $id][0].size", {
    id: assetRef,
  });

  if (typeof size === "number" && isImageTooLarge(size)) {
    return getImageTooLargeMessage(size);
  }

  return true;
}

export function withImageSizeLimit(assetSources: AssetSource[]): AssetSource[] {
  return assetSources.map((source) => {
    const BaseUploader = source.Uploader;
    if (!BaseUploader) return source;

    class SizeLimitedUploader extends BaseUploader {
      override upload(
        files: File[],
        options?: {
          schemaType?: SchemaType;
          onChange?: (patch: unknown) => void;
        }
      ): AssetSourceUploadFile[] {
        const oversized = files.filter((file) => isImageTooLarge(file.size));
        if (oversized.length > 0) {
          for (const file of oversized) {
            rejectionCounter += 1;
            notifyImageUploadError({
              id: `img-limit-${Date.now()}-${rejectionCounter}`,
              fileName: file.name || "Image",
              sizeBytes: file.size,
            });
          }
          throw new Error(
            getImageTooLargeMessage(oversized[0].size, oversized[0].name)
          );
        }

        return super.upload(files, options);
      }
    }

    return {
      ...source,
      Uploader: SizeLimitedUploader,
    };
  });
}
