/* Add one entry per published build plan. IDs are used in ?plan= URLs. */
window.RTS_BUILD_PLANS = Object.freeze({
  "raised-planter": {
    title: "5' × 2' Elevated Cedar Planter",
    headline: "Build a 5' × 2' elevated cedar planter.",
    description: "Actual dimensions, a practical cut list, and assembly instructions—based on how Reclaim to Sustain builds it.",
    image: "images/planter-box.png",
    imageAlt: "Elevated wooden planter box",
    pdf: "green-pergola-5x2-raised-planter-plans.pdf",
    features: [
      ["5' × 2' dimensions", "36\" legs + 22\" walls"],
      ["Cut list", "4×4, cedar + 2×4 frame"],
      ["Build diagrams", "Wall + bottom-frame layouts"],
      ["Custom sizing", "Formulas for other sizes"]
    ]
  }
  /* When the finished hat-rack PDF is uploaded to woodworks/, add:
  ,"hat-rack": {
    title: "Eight-Slat Hat Rack",
    headline: "Build an eight-slat wooden hat rack.",
    description: "Measurements, materials and step-by-step construction.",
    image: "images/hat-rack.png",
    imageAlt: "Wooden eight-slat hat rack",
    pdf: "hat-rack-build-plans.pdf",
    features: [["Materials", "Shopping list"], ["Cut list", "Measured cuts"], ["Assembly", "Build sequence"]]
  }
  */
});
