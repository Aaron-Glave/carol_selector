/** Pulls the file ID out of a Google Drive share link, or returns null. */
function extractDriveId(link) {
    const m = link.match(/\/d\/([^/?]+)/) || link.match(/[?&]id=([^&]+)/);
    return m ? m[1] : null;
}

/** Builds a displayable image URL from a Drive file ID. */
function driveImageUrl(id) {
    return `https://drive.google.com/thumbnail?id=${id}&sz=w1000`;
}

/** Drive links become thumbnail URLs. Other http(s) links are kept as typed. */
function normalizeImageUrl(link) {
    link = link.trim();
    if (link.includes('drive.google.com')) {
        const id = extractDriveId(link);
        return id ? driveImageUrl(id) : null;
    }
    return /^https?:\/\//i.test(link) ? link : null;
}

/**
 Resolves true if the browser can load the image, false otherwise. */
function imageLoads(url) {
    return new Promise(resolve => {
        const probe = new Image();
        probe.onload = () => resolve(true);
        probe.onerror = () => resolve(false);
        probe.src = url;
    });
}
