// Natural size of every site photo, so frames can match the photo instead of cropping people out.
// Regenerate if a photo is replaced.
export const photoSize: Record<string, { w: number; h: number }> = {
  '/photos/award-bml-munjal-2015.jpeg': { w: 1080, h: 745 },
  '/photos/award-golden-peacock.jpeg': { w: 842, h: 842 },
  '/photos/award-gptw-2017.jpeg': { w: 800, h: 450 },
  '/photos/cbdt-batch-5.jpeg': { w: 1600, h: 1200 },
  '/photos/classroom-teaching.jpeg': { w: 1160, h: 870 },
  '/photos/imt-ghaziabad-hrm-cohort.jpeg': { w: 1280, h: 960 },
  '/photos/lecture-hall.jpeg': { w: 1160, h: 870 },
  '/photos/mahindra-finance-chairmans-club.jpeg': { w: 1600, h: 1200 },
  '/photos/mdi-gurugram-lecture-hall.jpeg': { w: 1152, h: 648 },
  '/photos/mdi-gurugram-podium.jpeg': { w: 1600, h: 871 },
  '/photos/ufo-moviez-cxo-strategy-meet.jpeg': { w: 1129, h: 591 },
  '/photos/with-prof-ram-charan.jpeg': { w: 1080, h: 743 },
  '/photos/xlri-convocation.jpeg': { w: 576, h: 576 },
  '/photos/yes-bank-transformation-series.jpeg': { w: 800, h: 450 },
  '/photos/yes-school-banking.jpeg': { w: 680, h: 471 },
  '/photos/imt-ghaziabad-mba-cohort-a.jpeg': { w: 1280, h: 960 },
  '/photos/imt-ghaziabad-mba-cohort-b.jpeg': { w: 1600, h: 1200 },
  '/photos/imt-ghaziabad-mba-cohort-c.jpeg': { w: 1600, h: 1200 },
  '/photos/iim-raipur-emba-batch.jpeg': { w: 1600, h: 1200 },
  '/photos/iim-raipur-emba-selfie.jpeg': { w: 1600, h: 1200 },
  '/photos/mdi-gurugram-executive-batch.jpeg': { w: 1600, h: 1189 },
  '/photos/great-lakes-mba-cohort.jpeg': { w: 1600, h: 1200 },
  '/brand/warren-portrait-office.jpg': { w: 900, h: 1200 },
  '/photos/times-ascent-dream-companies.jpg': { w: 960, h: 678 },
  '/milestones/teaching-classroom.jpeg': { w: 390, h: 740 },
  '/milestones/xlri-phd-graduation.jpeg': { w: 720, h: 720 },
};

/** CSS aspect-ratio for a photo, e.g. "1600 / 871". */
export const ratio = (src: string) => { const s = photoSize[src]; return s ? `${s.w} / ${s.h}` : "4 / 3"; };

/** Width / height as a plain number, for CSS such as calc(var(--h) * var(--r)). */
export const ratioNum = (src: string) => { const s = photoSize[src]; return s ? +(s.w / s.h).toFixed(4) : 4 / 3; };
