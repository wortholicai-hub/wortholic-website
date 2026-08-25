"use client";

import { useEffect } from "react";

export default function ScrollUp() {
  // Block body on purpose: an implicit return here would be treated as the
  // effect's cleanup function and throw "destroy is not a function" when the
  // component unmounts during client-side navigation.
  useEffect(() => {
    window.document.scrollingElement?.scrollTo(0, 0);
  }, []);

  return null;
}
