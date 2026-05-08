/**
 * Lesson data: "Comparing Microscopy Techniques"
 *
 * Baked into TypeScript from the YAML source. 2 nodes, 6 granules, 19 total points.
 */

import type { Lesson } from "../core/models";

export const microscopyLesson: Lesson = {
  id: "microscopy-techniques",
  title: "Comparing Microscopy Techniques",
  totalPoints: 19,
  groundingThreshold: 0.8,
  nodes: [
    {
      id: "how-microscopy-developed",
      title: "How Microscopy Techniques Developed",
      order: 1,
      granules: [
        {
          id: "microscopy-timeline",
          order: 1,
          points: 3,
          concepts: [
            { id: "light-date", detail: "Light microscopes developed mid-1600s" },
            { id: "electron-date", detail: "Electron microscopes developed 1930s" },
            { id: "gap", detail: "Roughly 300-year gap between them" },
          ],
          teach:
            "Light microscopes were first developed in the mid-1600s. Electron microscopes came much later, in the 1930s. That's roughly a 300-year gap, which gives you a sense of just how big a leap electron microscopy was.",
          verifyQuestion:
            "When were light microscopes and electron microscopes developed, and roughly how long was there between them?",
          verifyAccept: [
            "mid-1600s or 1600s for light microscopes",
            "1930s for electron microscopes",
            "approximately 300 years or 3 centuries for the gap",
          ],
          teachingComponents: [
            {
              type: "timeline",
              description: "Timeline showing light microscopes (mid-1600s) and electron microscopes (1930s) with the 300-year gap. Reference this: explain what the gap means and why electron microscopy was such a leap.",
              props: {
                events: [
                  { date: "Mid-1600s", title: "Light microscopes developed", description: "First compound microscopes using visible light." },
                  { date: "1930s", title: "Electron microscopes developed", description: "A 300-year leap to electron-based imaging." },
                ],
              },
            },
          ],
        },
        {
          id: "light-vs-electron-mechanism",
          order: 2,
          points: 3,
          concepts: [
            { id: "light-beam", detail: "Light microscopes use a beam of light" },
            { id: "electron-beam", detail: "Electron microscopes use a beam of electrons" },
            { id: "wavelength-reason", detail: "Electrons have shorter wavelength, enabling more detail" },
          ],
          teach:
            "Light microscopes use a beam of light to form an image. Electron microscopes use a beam of electrons instead. The reason that matters is electrons have a much shorter wavelength than light, which means they can reveal far more detail.",
          verifyQuestion:
            "What does each type of microscope use to form an image, and why does that difference matter?",
          verifyAccept: [
            "Light microscopes use light / beam of light",
            "Electron microscopes use electrons / beam of electrons",
            "Shorter wavelength enables more detail / finer resolution",
          ],
          teachingComponents: [
            {
              type: "comparison",
              description: "Comparison of light vs electron microscopes: beam type, wavelength, and detail level. Reference this: explain WHY the shorter wavelength matters for seeing detail.",
              props: {
                title: "Light vs Electron Microscopes",
                headers: ["Light Microscope", "Electron Microscope"],
                items: [
                  { label: "Beam type", values: ["Visible light", "Electrons"] },
                  { label: "Wavelength", values: ["Long (400-700nm)", "Very short (~0.004nm)"] },
                  { label: "Detail level", values: ["Lower", "Much higher"] },
                ],
              },
            },
          ],
        },
        {
          id: "tem-vs-sem",
          order: 3,
          points: 3,
          concepts: [
            { id: "tem-mechanism", detail: "TEM fires electrons through thin specimen slice, produces 2D image" },
            { id: "sem-mechanism", detail: "SEM bounces electrons off surface, produces 3D image" },
            { id: "distinction", detail: "TEM = through (cross-section, 2D), SEM = off surface (3D)" },
          ],
          teach:
            "A Transmission Electron Microscope (TEM) fires electrons through a really thin slice of the specimen, producing a flat 2D cross-section image. A Scanning Electron Microscope (SEM) bounces electrons off the surface, building up a 3D image of what the outside looks like. TEM looks through, SEM looks at.",
          verifyQuestion:
            "How does a TEM produce an image compared to a SEM?",
          verifyAccept: [
            "TEM fires/sends electrons through the specimen or a thin slice",
            "TEM produces 2D / cross-section images",
            "SEM bounces electrons off the surface",
            "SEM produces 3D / surface images",
          ],
          teachingComponents: [
            {
              type: "comparison",
              description: "TEM vs SEM comparison: beam direction, image type, and what each is best for. Reference this: help the student remember TEM = through (2D) and SEM = surface (3D).",
              props: {
                title: "TEM vs SEM",
                headers: ["TEM", "SEM"],
                items: [
                  { label: "Beam direction", values: ["Through specimen", "Bounced off surface"] },
                  { label: "Image type", values: ["2D cross-section", "3D surface image"] },
                  { label: "Best for", values: ["Internal structure", "Surface detail"] },
                ],
              },
            },
          ],
        },
      ],
    },
    {
      id: "magnification-and-resolution",
      title: "Magnification and Resolution Differences",
      order: 2,
      granules: [
        {
          id: "magnification-comparison",
          order: 1,
          points: 3,
          concepts: [
            { id: "light-mag", detail: "Light microscopes magnify up to approximately x2,000" },
            { id: "electron-mag", detail: "Electron microscopes magnify up to approximately x2,000,000" },
            { id: "mag-difference", detail: "Roughly 1,000 times more powerful" },
          ],
          teach:
            "Light microscopes can magnify up to around 2,000 times. Electron microscopes can magnify up to around 2,000,000 times. That means electron microscopes are roughly 1,000 times more powerful in terms of magnification.",
          verifyQuestion:
            "What are the maximum magnifications for light and electron microscopes, and roughly how much more powerful is the electron microscope?",
          verifyAccept: [
            "Light approximately x2,000",
            "Electron approximately x2,000,000",
            "Approximately 1,000 times difference",
          ],
          teachingComponents: [
            {
              type: "table",
              description: "Magnification table: Light x2,000, Electron x2,000,000, difference ~1,000x. Reference this: help the student grasp the scale of the difference.",
              props: {
                caption: "Maximum Magnification",
                headers: ["Microscope", "Max Magnification"],
                rows: [
                  ["Light", "x2,000"],
                  ["Electron", "x2,000,000"],
                  ["Difference", "~1,000x more powerful"],
                ],
              },
            },
          ],
        },
        {
          id: "resolution-comparison",
          order: 2,
          points: 4,
          concepts: [
            { id: "resolution-definition", detail: "Resolution is the ability to distinguish two separate points" },
            { id: "light-resolution", detail: "Light microscopes resolve to approximately 200nm" },
            { id: "sem-resolution", detail: "SEM resolves to approximately 10nm" },
            { id: "tem-resolution", detail: "TEM resolves to approximately 0.2nm" },
          ],
          teach:
            "Resolution is the ability to distinguish between two separate points. You can magnify something a million times, but if the image is blurry you can't see the detail. Light microscopes resolve to about 200 nanometres. SEMs get down to about 10nm. TEMs go the furthest at about 0.2nm.",
          verifyQuestion:
            "What is resolution, and what are the resolution limits for each type of microscope?",
          verifyAccept: [
            "Resolution is the ability to distinguish between two separate points",
            "Light microscopes approximately 200nm",
            "SEM approximately 10nm",
            "TEM approximately 0.2nm",
          ],
          teachingComponents: [
            {
              type: "table",
              description: "Resolution table: Light ~200nm, SEM ~10nm, TEM ~0.2nm. Reference this: explain what resolution actually means and why these numbers matter more than magnification alone.",
              props: {
                caption: "Resolution Limits",
                headers: ["Microscope", "Resolution"],
                rows: [
                  ["Light", "~200 nm"],
                  ["SEM", "~10 nm"],
                  ["TEM", "~0.2 nm"],
                ],
              },
            },
          ],
        },
        {
          id: "practical-pros-cons",
          order: 3,
          points: 3,
          concepts: [
            { id: "light-advantages", detail: "Cheap, portable, can view live specimens" },
            { id: "electron-disadvantages", detail: "Expensive, large, need controlled environments, kills specimen" },
            { id: "tradeoff", detail: "Power versus practicality trade-off" },
          ],
          teach:
            "Light microscopes are cheap, portable, and can view live specimens. Electron microscopes are far more powerful but expensive, large, need controlled environments, and the preparation process kills the specimen. There is a real trade-off: power versus practicality.",
          verifyQuestion:
            "Can you give me two advantages that light microscopes have over electron microscopes?",
          verifyAccept: [
            "Cheap / inexpensive",
            "Portable",
            "Can view live specimens",
          ],
          verifyPassThreshold: 2,
          teachingComponents: [
            {
              type: "comparison",
              description: "Practical trade-offs: cost, size, specimen handling, and environment for light vs electron microscopes. Reference this: explain the power vs practicality trade-off.",
              props: {
                title: "Light vs Electron: Practical Trade-offs",
                headers: ["Light Microscope", "Electron Microscope"],
                items: [
                  { label: "Cost", values: ["Cheap", "Very expensive"] },
                  { label: "Size", values: ["Portable", "Room-sized"] },
                  { label: "Specimens", values: ["Can view live", "Kills specimen"] },
                  { label: "Environment", values: ["Any setting", "Controlled vacuum"] },
                ],
              },
            },
          ],
        },
      ],
    },
  ],
  glossary: [
    {
      term: "light microscope",
      aliases: ["light microscopes"],
      definition:
        "A microscope that uses a beam of visible light to magnify specimens. Developed in the mid-1600s, with magnification up to around x2,000.",
    },
    {
      term: "electron microscope",
      aliases: ["electron microscopes"],
      definition:
        "A microscope that uses a beam of electrons instead of light, enabling much higher magnification and resolution.",
    },
    {
      term: "TEM",
      aliases: ["Transmission Electron Microscope", "Transmission Electron Microscopes"],
      definition:
        "A type of electron microscope that fires electrons through a thin specimen slice to produce a detailed 2D cross-section image.",
    },
    {
      term: "SEM",
      aliases: ["Scanning Electron Microscope", "Scanning Electron Microscopes"],
      definition:
        "A type of electron microscope that bounces electrons off a specimen's surface to build up a detailed 3D image.",
    },
    {
      term: "magnification",
      definition:
        "How much larger an image appears compared to the actual size of the specimen. Measured as a multiplier, e.g. x2,000.",
    },
    {
      term: "resolution",
      definition:
        "The ability to distinguish between two separate points that are close together. Higher resolution means finer detail, regardless of magnification.",
    },
    {
      term: "wavelength",
      definition:
        "The distance between successive peaks of a wave. Electrons have a much shorter wavelength than visible light, which is why electron microscopes can resolve finer detail.",
    },
    {
      term: "specimen",
      aliases: ["specimens"],
      definition:
        "The sample or object being examined under a microscope.",
    },
    {
      term: "nanometre",
      aliases: ["nm", "nanometres", "nanometer", "nanometers"],
      definition:
        "A unit of length equal to one billionth of a metre. Used to measure microscope resolution.",
    },
  ],
};
