import { useEffect, useState } from "react";
import styles from "@/styles/Share.module.css";
import { trackEvent, getPageType } from "@/utils/mixpanel";

interface ShareBarProps {
  /** Short line that goes in front of the link, e.g. "NH₄Cl salt analysis with viva". */
  text: string;
  /** Path on saltanalysis.com, e.g. "/salt/nh_4|cl/analysis". */
  path: string;
  /** Where on the page this bar sits, for analytics. */
  placement?: string;
  /** Show the floating WhatsApp button on phones as well as the inline row. */
  floating?: boolean;
}

const SITE = "https://saltanalysis.com";

export const shareUrl = (path: string, source: string, content?: string) => {
  // Salt ids contain "|"; WhatsApp and SMS linkifiers stop a link at a raw pipe.
  const url = new URL(path.replace(/\|/g, "%7C"), SITE);
  url.searchParams.set("utm_source", source);
  url.searchParams.set("utm_medium", "share");
  if (content) url.searchParams.set("utm_content", content);
  return url.toString();
};

export const whatsappHref = (text: string, path: string, content?: string) =>
  `https://wa.me/?text=${encodeURIComponent(`${text}\n${shareUrl(path, "whatsapp", content)}`)}`;

const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="currentColor">
    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.9-4.45 9.9-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm0 18.15h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.21 8.21 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24 2.2 0 4.27.86 5.83 2.42a8.18 8.18 0 0 1 2.41 5.83c0 4.54-3.7 8.23-8.24 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.24-.64.8-.78.97-.15.16-.29.18-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.5.11-.11.25-.29.37-.43.13-.15.17-.25.25-.41.08-.17.04-.31-.02-.43-.06-.13-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.43.06-.66.31-.22.25-.86.85-.86 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.23-.16-.48-.28Z" />
  </svg>
);

const ShareBar: React.FC<ShareBarProps> = ({ text, path, placement = "inline", floating = false }) => {
  const [canNativeShare, setCanNativeShare] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setCanNativeShare(typeof navigator !== "undefined" && typeof navigator.share === "function");
  }, []);

  const track = (channel: string, where = placement) =>
    trackEvent("Share Clicked", {
      channel,
      placement: where,
      page_path: path,
      page_type: getPageType(path),
    });

  const nativeShare = async () => {
    track("native");
    try {
      await navigator.share({ title: text, text, url: shareUrl(path, "native_share") });
    } catch {
      // user closed the sheet
    }
  };

  const copy = async () => {
    track("copy_link");
    try {
      await navigator.clipboard.writeText(shareUrl(path, "copy_link"));
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // clipboard blocked
    }
  };

  return (
    <>
      <div className={styles.bar} role="group" aria-label="Share this page">
        <span className={styles.label}>Send to your lab group</span>
        <a
          className={`${styles.button} ${styles.whatsapp}`}
          href={whatsappHref(text, path)}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => track("whatsapp")}
        >
          <WhatsAppIcon /> WhatsApp
        </a>
        {canNativeShare && (
          <button type="button" className={styles.button} onClick={nativeShare}>
            Share…
          </button>
        )}
        <button type="button" className={styles.button} onClick={copy}>
          {copied ? "Link copied" : "Copy link"}
        </button>
      </div>
      {floating && (
        <a
          className={styles.fab}
          href={whatsappHref(text, path)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Share on WhatsApp"
          onClick={() => track("whatsapp", "floating")}
        >
          <WhatsAppIcon />
        </a>
      )}
    </>
  );
};

export default ShareBar;
