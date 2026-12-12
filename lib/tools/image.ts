import { runCatalogTool } from "@/lib/catalog-ops";

export function addBackgroundToImage(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("add-background-to-image", { files, fields, text });
}

export function addTextToGif(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("add-text-to-gif", { files, fields, text });
}

export function addTextToImage(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("add-text-to-image", { files, fields, text });
}

export function appIconGenerator(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("app-icon-generator", { files, fields, text });
}

export function autoWhiteBalance(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("auto-white-balance", { files, fields, text });
}

export function base64ToImage(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("base64-to-image", { files, fields, text });
}

export function batchCropToRatio(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("batch-crop-to-ratio", { files, fields, text });
}

export function batchImageCompressor(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("batch-image-compressor", { files, fields, text });
}

export function batchImageRotate(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("batch-image-rotate", { files, fields, text });
}

export function batchImageTransform(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("batch-image-transform", { files, fields, text });
}

export function browserMockup(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("browser-mockup", { files, fields, text });
}

export function chromaKeyRemover(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("chroma-key-remover", { files, fields, text });
}

export function circleCrop(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("circle-crop", { files, fields, text });
}

export function compressImageToSize(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("compress-image-to-size", { files, fields, text });
}

export function contactSheet(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("contact-sheet", { files, fields, text });
}

export function imageCropper(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("image-cropper", { files, fields, text });
}

export function dominantColorExtractor(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("dominant-color-extractor", { files, fields, text });
}

export function exifEditor(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("exif-editor", { files, fields, text });
}

export function faviconGenerator(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("favicon-generator", { files, fields, text });
}

export function gifMaker(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("gif-maker", { files, fields, text });
}

export function gifSpeedChanger(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("gif-speed-changer", { files, fields, text });
}

export function halftoneEffect(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("halftone-effect", { files, fields, text });
}

export function imageBorderFrame(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("image-border-frame", { files, fields, text });
}

export function imageColorBlindnessPreview(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("image-color-blindness-preview", { files, fields, text });
}

export function imageColorPicker(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("image-color-picker", { files, fields, text });
}

export function imageCombiner(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("image-combiner", { files, fields, text });
}

export function imageCompare(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("image-compare", { files, fields, text });
}

export function imageCompressor(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("image-compressor", { files, fields, text });
}

export function imageConverter(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("image-converter", { files, fields, text });
}

export function imageDenoise(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("image-denoise", { files, fields, text });
}

export function imageDimensions(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("image-dimensions", { files, fields, text });
}

export function imageDithering(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("image-dithering", { files, fields, text });
}

export function imageDpiChanger(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("image-dpi-changer", { files, fields, text });
}

export function imageEffects(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("image-effects", { files, fields, text });
}

export function imageFlipper(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("image-flipper", { files, fields, text });
}

export function imageHistogram(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("image-histogram", { files, fields, text });
}

export function imageMetadataViewer(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("image-metadata-viewer", { files, fields, text });
}

export function imageOverlay(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("image-overlay", { files, fields, text });
}

export function imageResizer(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("image-resizer", { files, fields, text });
}

export function imageRotator(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("image-rotator", { files, fields, text });
}

export function imageSplitter(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("image-splitter", { files, fields, text });
}

export function imageToAscii(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("image-to-ascii", { files, fields, text });
}

export function imageToBase64(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("image-to-base64", { files, fields, text });
}

export function imageToIco(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("image-to-ico", { files, fields, text });
}

export function imageToSvgTracer(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("image-to-svg-tracer", { files, fields, text });
}

export function imageToText(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("image-to-text", { files, fields, text });
}

export function imageViewer(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("image-viewer", { files, fields, text });
}

export function imageWatermark(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("image-watermark", { files, fields, text });
}

export function polaroidFrameMaker(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("polaroid-frame-maker", { files, fields, text });
}

export function levelsCurvesEditor(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("levels-curves-editor", { files, fields, text });
}

export function lutColorGrading(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("lut-color-grading", { files, fields, text });
}

export function memeGenerator(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("meme-generator", { files, fields, text });
}

export function passportPhotoMaker(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("passport-photo-maker", { files, fields, text });
}

export function photoCollageMaker(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("photo-collage-maker", { files, fields, text });
}

export function placeholderImageGenerator(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("placeholder-image-generator", { files, fields, text });
}

export function posterSplitter(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("poster-splitter", { files, fields, text });
}

export function removeSolidBackground(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("remove-solid-background", { files, fields, text });
}

export function replaceColor(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("replace-color", { files, fields, text });
}

export function gifResizerOptimizer(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("gif-resizer-optimizer", { files, fields, text });
}

export function roundedCorners(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("rounded-corners", { files, fields, text });
}

export function screenshotStudio(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("screenshot-studio", { files, fields, text });
}

export function signatureExtractor(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("signature-extractor", { files, fields, text });
}

export function signatureGenerator(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("signature-generator", { files, fields, text });
}

export function spriteSheetGenerator(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("sprite-sheet-generator", { files, fields, text });
}

export function tiffToPng(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("tiff-to-png", { files, fields, text });
}

export function addCaptionToImage(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("add-caption-to-image", { files, fields, text });
}

export function addLogoToImage(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("add-logo-to-image", { files, fields, text });
}

export function avifToJpg(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("avif-to-jpg", { files, fields, text });
}

export function avifToPng(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("avif-to-png", { files, fields, text });
}

export function batchImageConverter(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("batch-image-converter", { files, fields, text });
}

export function batchImageResizer(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("batch-image-resizer", { files, fields, text });
}

export function thresholdImage(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("threshold-image", { files, fields, text });
}

export function blurImage(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("blur-image", { files, fields, text });
}

export function bmpToPng(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("bmp-to-png", { files, fields, text });
}

export function duotoneEffect(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("duotone-effect", { files, fields, text });
}

export function edgeDetection(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("edge-detection", { files, fields, text });
}

export function embossEffect(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("emboss-effect", { files, fields, text });
}

export function filmGrain(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("film-grain", { files, fields, text });
}

export function gammaCorrection(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("gamma-correction", { files, fields, text });
}

export function gifToJpg(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("gif-to-jpg", { files, fields, text });
}

export function gifToPng(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("gif-to-png", { files, fields, text });
}

export function grayscaleImage(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("grayscale-image", { files, fields, text });
}

export function heicToJpg(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("heic-to-jpg", { files, fields, text });
}

export function heicToPng(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("heic-to-png", { files, fields, text });
}

export function heicToWebp(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("heic-to-webp", { files, fields, text });
}

export function hueShift(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("hue-shift", { files, fields, text });
}

export function invertColors(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("invert-colors", { files, fields, text });
}

export function jpgToGif(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("jpg-to-gif", { files, fields, text });
}

export function jpgToPng(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("jpg-to-png", { files, fields, text });
}

export function jpgToWebp(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("jpg-to-webp", { files, fields, text });
}

export function laptopMockup(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("laptop-mockup", { files, fields, text });
}

export function macWindowFrame(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("mac-window-frame", { files, fields, text });
}

export function makeImageSquare(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("make-image-square", { files, fields, text });
}

export function paletteFromImage(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("palette-from-image", { files, fields, text });
}

export function phoneMockup(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("phone-mockup", { files, fields, text });
}

export function imageFilters(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("image-filters", { files, fields, text });
}

export function photoToSketch(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("photo-to-sketch", { files, fields, text });
}

export function pixelArtEffect(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("pixel-art-effect", { files, fields, text });
}

export function pngToGif(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("png-to-gif", { files, fields, text });
}

export function pngToIco(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("png-to-ico", { files, fields, text });
}

export function pngToJpg(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("png-to-jpg", { files, fields, text });
}

export function pngToWebp(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("png-to-webp", { files, fields, text });
}

export function posterizeImage(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("posterize-image", { files, fields, text });
}

export function removeWhiteBackground(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("remove-white-background", { files, fields, text });
}

export function sepiaFilter(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("sepia-filter", { files, fields, text });
}

export function sharpenImage(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("sharpen-image", { files, fields, text });
}

export function solarizeImage(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("solarize-image", { files, fields, text });
}

export function splitImageInHalf(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("split-image-in-half", { files, fields, text });
}

export function stitchImagesHorizontal(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("stitch-images-horizontal", { files, fields, text });
}

export function stitchScreenshotsVertical(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("stitch-screenshots-vertical", { files, fields, text });
}

export function stripImageMetadata(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("strip-image-metadata", { files, fields, text });
}

export function textFavicon(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("text-favicon", { files, fields, text });
}

export function vignetteEffect(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("vignette-effect", { files, fields, text });
}

export function webImageOptimizer(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("web-image-optimizer", { files, fields, text });
}

export function webpToJpg(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("webp-to-jpg", { files, fields, text });
}

export function webpToPng(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("webp-to-png", { files, fields, text });
}

export function windowsWindowFrame(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("windows-window-frame", { files, fields, text });
}

export function profilePictureMaker(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("profile-picture-maker", { files, fields, text });
}

export function quoteCardMaker(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("quote-card-maker", { files, fields, text });
}

export function socialImageMaker(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("social-image-maker", { files, fields, text });
}

export function socialImageResizer(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("social-image-resizer", { files, fields, text });
}

export function socialImageSizeGuide(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("social-image-size-guide", { files, fields, text });
}

export function facebookCoverImage(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("facebook-cover-image", { files, fields, text });
}

export function instagramCarouselSplitter(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("instagram-carousel-splitter", { files, fields, text });
}

export function instagramPostImage(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("instagram-post-image", { files, fields, text });
}

export function instagramStoryImage(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("instagram-story-image", { files, fields, text });
}

export function linkedinBannerImage(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("linkedin-banner-image", { files, fields, text });
}

export function linkedinPostImage(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("linkedin-post-image", { files, fields, text });
}

export function openGraphImageMaker(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("open-graph-image-maker", { files, fields, text });
}

export function pinterestPinImage(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("pinterest-pin-image", { files, fields, text });
}

export function xHeaderImage(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("x-header-image", { files, fields, text });
}

export function xPostImage(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("x-post-image", { files, fields, text });
}

export function youtubeBannerImage(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("youtube-banner-image", { files, fields, text });
}

export function youtubeThumbnailImage(files: File[], fields: Record<string, string>, text: string) {
    return runCatalogTool("youtube-thumbnail-image", { files, fields, text });
}

