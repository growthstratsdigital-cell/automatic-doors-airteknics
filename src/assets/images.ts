// Do not edit manually

export const IMAGES = {
  AIRTEKNICS_LOGO_1: "/images/airteknics-logo.png",
  AIRTEKNICS_SLIDING_DOORS_5: "/images/airteknics-sliding-doors.jpg",
  AIRTEKNICS_SLIDING_DOORS_8: "/images/airteknics-sliding-doors.png",
  AUTOMATIC_SWING_DOORS_4: "/images/automatic-swing-doors.jpg",
  AUTOMATIC_SWING_DOORS_7: "/images/automatic-swing-doors.png",
  INDUSTRY_IMAGE_3: "/images/industry-image.jpg",
  SWING_AUTOMATIC_DOORS_2: "/images/swing-automatic-doors.jpg",
  SWING_AUTOMATIC_DOORS_6: "/images/swing-automatic-doors.png",
} as const;

export type ImageKey = keyof typeof IMAGES;
