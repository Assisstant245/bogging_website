import { useEffect, useState } from "react";
import DOMPurify from "dompurify";

const BlogContent = ({ content }) => {
  const [sanitizedContent, setSanitizedContent] = useState("");

  useEffect(() => {
    if (typeof window !== "undefined") {
      const clean = DOMPurify.sanitize(content, {
        USE_PROFILES: { html: true }, // Use default HTML profile
        // ALLOWED_ATTR: ["style", "class", "id"],
        // ALLOWED_TAGS: [
        //   "div",
        //   "span",
        //   "p",
        //   "h1",
        //   "h2",
        //   "h3",
        //   "ul",
        //   "li",
        //   "ol",
        //   "a",
        //   "strong",
        //   "em",
        //   "br",
        //   "img",
        //   "blockquote",
        //   "pre",
        // ],
        FORBID_TAGS: [], // Do not forbid any tags
        FORBID_ATTR: [], // Do not forbid any attributes
      });
      console.log("Sanitized Content: ", clean); // Debug content
      setSanitizedContent(clean);
    }
  }, [content]);

  return <div dangerouslySetInnerHTML={{ __html: sanitizedContent }}></div>;
};

export default BlogContent;
