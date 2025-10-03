const isMobile = () => {
  const isMobile =
    /Mobi|Android|iPhone|iPad|iPod/i.test(window?.navigator?.userAgent) ||
    window?.innerWidth <= 768;

  return !!isMobile;
};

const getDeviceDimensions = () => {
  return {
    height: window?.innerHeight,
    width: window?.innerWidth,
  };
};

export { isMobile, getDeviceDimensions };
