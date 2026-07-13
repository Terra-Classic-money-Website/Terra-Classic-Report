import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const root = process.cwd();
const manifest = JSON.parse(fs.readFileSync(path.join(root, "content/report-import-manifest.json"), "utf8"));
const errors = [];
const maxFileBytes = 100 * 1024 * 1024;
const hardArtifactBytes = 950 * 1024 * 1024;
const warningArtifactBytes = 750 * 1024 * 1024;

function sha256(buffer) {
  return crypto.createHash("sha256").update(buffer).digest("hex");
}

function publicPath(localPath) {
  return path.join(root, "public", localPath.replace(/^\/+/, ""));
}

function listFiles(dir) {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const target = path.join(dir, entry.name);
    return entry.isDirectory() ? listFiles(target) : [target];
  });
}

for (const image of manifest.images.binaries) {
  const filePath = publicPath(image.localPath);
  if (!fs.existsSync(filePath)) {
    errors.push("Missing image " + image.localPath + ".");
    continue;
  }
  const buffer = fs.readFileSync(filePath);
  if (buffer.length !== image.bytes) errors.push("Image byte size mismatch for " + image.localPath + ".");
  if (sha256(buffer) !== image.sha256) errors.push("Image checksum mismatch for " + image.localPath + ".");
  const metadata = await sharp(buffer).metadata();
  if (metadata.width !== image.width || metadata.height !== image.height || metadata.format !== "png") {
    errors.push("Image format or dimensions mismatch for " + image.localPath + ".");
  }
  if (image.altReviewed !== true) errors.push("Image alt text is not reviewed for " + image.localPath + ".");
}

for (const video of manifest.videos.binaries) {
  const filePath = publicPath(video.localPath);
  const posterPath = publicPath(video.posterPath);
  if (!fs.existsSync(filePath)) {
    errors.push("Missing video " + video.localPath + ".");
    continue;
  }
  const buffer = fs.readFileSync(filePath);
  if (buffer.length !== video.bytes) errors.push("Video byte size mismatch for " + video.localPath + ".");
  if (sha256(buffer) !== video.sha256) errors.push("Video checksum mismatch for " + video.localPath + ".");
  if (buffer.length >= maxFileBytes) errors.push("Video reaches GitHub's 100 MiB file limit: " + video.localPath + ".");
  const moov = buffer.indexOf(Buffer.from("moov"));
  const mdat = buffer.indexOf(Buffer.from("mdat"));
  if (moov < 0 || mdat < 0 || moov > mdat) errors.push("Video is not fast-start optimized: " + video.localPath + ".");
  if (!fs.existsSync(posterPath)) {
    errors.push("Missing video poster " + video.posterPath + ".");
  } else {
    const poster = fs.readFileSync(posterPath);
    if (poster.length !== video.posterBytes) errors.push("Poster byte size mismatch for " + video.posterPath + ".");
    if (sha256(poster) !== video.posterSha256) errors.push("Poster checksum mismatch for " + video.posterPath + ".");
  }
}

const assetRoot = path.join(root, "public/assets/report");
const actualFiles = listFiles(assetRoot);
const expectedFiles = new Set([
  ...manifest.images.binaries.map((item) => publicPath(item.localPath)),
  ...manifest.videos.binaries.flatMap((item) => [publicPath(item.localPath), publicPath(item.posterPath)]),
].map((item) => path.resolve(item)));
for (const filePath of actualFiles) {
  if (!expectedFiles.has(path.resolve(filePath))) errors.push("Unexpected report media file " + path.relative(root, filePath) + ".");
}
if (actualFiles.length !== expectedFiles.size) {
  errors.push("Expected " + expectedFiles.size + " report media files, found " + actualFiles.length + ".");
}

const artifactBytes = actualFiles.reduce((total, filePath) => total + fs.statSync(filePath).size, 0);
if (artifactBytes >= hardArtifactBytes) errors.push("Report media exceeds the 950 MiB hard artifact threshold.");
if (artifactBytes >= warningArtifactBytes) console.warn("Warning: report media exceeds the 750 MiB warning threshold.");

if (errors.length > 0) {
  console.error("Report media validation failed with " + errors.length + " issue(s):");
  for (const error of errors) console.error("- " + error);
  process.exit(1);
}

console.log(
  "Report media validation passed for 34 images, 14 original MP4s, 14 posters, and "
    + (artifactBytes / 1024 / 1024).toFixed(2) + " MiB.",
);
