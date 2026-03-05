const qrMount = document.getElementById("qrMount");
const qrDataInput = document.getElementById("qrData");
const dotColorInput = document.getElementById("dotColor");
const bgColorInput = document.getElementById("bgColor");
const dotStyleInput = document.getElementById("dotStyle");
const cornerStyleInput = document.getElementById("cornerStyle");
const logoInput = document.getElementById("logoInput");
const logoSizeInput = document.getElementById("logoSize");
const generateBtn = document.getElementById("generateBtn");
const downloadPngBtn = document.getElementById("downloadPngBtn");
const downloadSvgBtn = document.getElementById("downloadSvgBtn");

let logoDataUrl = "";

const qrCode = new QRCodeStyling({
  width: 300,
  height: 300,
  data: "https://example.com",
  image: "",
  qrOptions: {
    errorCorrectionLevel: "H"
  },
  dotsOptions: {
    color: "#111111",
    type: "square"
  },
  backgroundOptions: {
    color: "#ffffff"
  },
  cornersSquareOptions: {
    type: "square",
    color: "#111111"
  },
  imageOptions: {
    crossOrigin: "anonymous",
    margin: 6,
    imageSize: 0.2,
    hideBackgroundDots: true
  }
});

qrCode.append(qrMount);

function sanitizeData(value) {
  const trimmed = value.trim();
  return trimmed || "https://example.com";
}

function updateQr() {
  qrCode.update({
    data: sanitizeData(qrDataInput.value),
    image: logoDataUrl || "",
    dotsOptions: {
      color: dotColorInput.value,
      type: dotStyleInput.value
    },
    cornersSquareOptions: {
      color: dotColorInput.value,
      type: cornerStyleInput.value
    },
    cornersDotOptions: {
      color: dotColorInput.value,
      type: cornerStyleInput.value === "dot" ? "dot" : "square"
    },
    backgroundOptions: {
      color: bgColorInput.value
    },
    imageOptions: {
      crossOrigin: "anonymous",
      margin: 6,
      imageSize: Number(logoSizeInput.value),
      hideBackgroundDots: true
    }
  });
}

logoInput.addEventListener("change", (event) => {
  const [file] = event.target.files;
  if (!file) {
    logoDataUrl = "";
    updateQr();
    return;
  }

  const reader = new FileReader();
  reader.onload = () => {
    logoDataUrl = typeof reader.result === "string" ? reader.result : "";
    updateQr();
  };
  reader.readAsDataURL(file);
});

[
  qrDataInput,
  dotColorInput,
  bgColorInput,
  dotStyleInput,
  cornerStyleInput,
  logoSizeInput
].forEach((el) => {
  el.addEventListener("input", updateQr);
  el.addEventListener("change", updateQr);
});

generateBtn.addEventListener("click", updateQr);

downloadPngBtn.addEventListener("click", () => {
  updateQr();
  qrCode.download({
    extension: "png",
    name: "custom-qr"
  });
});

downloadSvgBtn.addEventListener("click", () => {
  updateQr();
  qrCode.download({
    extension: "svg",
    name: "custom-qr"
  });
});

updateQr();
