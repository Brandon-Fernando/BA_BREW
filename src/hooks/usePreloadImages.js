import { useEffect, useState } from "react";

const usePreloadImages = (images) => {
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    let cancelled = false;

    const preload = async () => {
      const promises = images.map(async (src) => {
        const img = new Image();
        img.src = src;
        await img.decode();
      });

      await Promise.allSettled(promises);

      if (!cancelled) {
        setLoaded(true);
      }
    };

    preload();

    return () => {
      cancelled = true;
    };
  }, [images]);

  return loaded;
};

export default usePreloadImages;