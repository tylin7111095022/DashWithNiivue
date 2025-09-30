import {
  Niivue,
  SLICE_TYPE,
} from "https://unpkg.com/@niivue/niivue@0.57.0/dist/index.js";

const volumeList = [{ url: `assets/demoData/000084401J/_0_11_volume.nii.gz` }];

const loadNifti = async function (volumeList) {
  if (typeof Niivue === "undefined") {
    throw new Error(
      "Niivue library is not defined. Check script loading order or if CDN loaded correctly."
    );
  }

  const nv = new Niivue({
    width: "100px",
    height: "600px",
    backColor: [0, 0, 0, 1],
    show3Dcrosshair: true,
    isResizeCanvas: true,
  });

  // Layout and display options
  const customLayout = [
    { sliceType: SLICE_TYPE.SAGITTAL, position: [0.0, 0.0, 0.32, 0.98] },
    { sliceType: SLICE_TYPE.CORONAL, position: [0.34, 0.0, 0.32, 0.98] },
    { sliceType: SLICE_TYPE.AXIAL, position: [0.68, 0.0, 0.32, 0.98] },
  ];

  nv.setCustomLayout(customLayout);
  nv.opts.crosshairWidth = 1;
  nv.opts.crosshairColor = [0, 1, 0];

  const canvas = document.querySelector("#gl");
  if (!canvas) {
    return;
  }

  await nv.attachToCanvas(canvas);
  await nv.loadVolumes(volumeList);
};

const initWhenReady = function () {
  const canvas = document.querySelector("#gl");
  if (canvas) {
    loadNifti(volumeList).catch((error) => {
      console.error("Error during Niivue initialization:", error);
    });
  } else {
    console.log("Canvas not ready, retrying...");
    setTimeout(initWhenReady, 100);
  }
};

window.onload = initWhenReady;
