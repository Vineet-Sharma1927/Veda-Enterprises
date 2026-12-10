export interface Product {
  id: string;
  name: string;
  categorySlug: CategorySlug;
  categoryName: string;
  image: string;
}

export type CategorySlug =
  | "pluggable-terminal-blocks"
  | "terminal-blocks"
  | "frc-connector-flat-cables"
  | "berg-strips-jumper"
  | "d-sub-connector-dust-covers"
  | "relimate-cpu-rj-connectors"
  | "buzzers-fuses-cell-holder";

export interface CategoryInfo {
  slug: CategorySlug;
  name: string;
  shortName: string;
  representativeImage: string;
  count: number;
}

export const PRODUCTS: Product[] = [
  // 1. Pluggable Terminal Blocks (Combicon) — 15 products
  {
    id: "ptb-01",
    name: "Double Decker 127",
    categorySlug: "pluggable-terminal-blocks",
    categoryName: "Pluggable Terminal Blocks (Combicon)",
    image: "/products/1_Pluggable_Terminal_Blocks/01_Double_Decker_127.png",
  },
  {
    id: "ptb-02",
    name: "SWT Connector",
    categorySlug: "pluggable-terminal-blocks",
    categoryName: "Pluggable Terminal Blocks (Combicon)",
    image: "/products/1_Pluggable_Terminal_Blocks/02_SWT_Connector.png",
  },
  {
    id: "ptb-03",
    name: "XY 2500 Female R/A 5.08mm",
    categorySlug: "pluggable-terminal-blocks",
    categoryName: "Pluggable Terminal Blocks (Combicon)",
    image: "/products/1_Pluggable_Terminal_Blocks/03_XY_2500_Female_RA_5.08mm.png",
  },
  {
    id: "ptb-04",
    name: "XY 2500 Female R/A 3.81mm",
    categorySlug: "pluggable-terminal-blocks",
    categoryName: "Pluggable Terminal Blocks (Combicon)",
    image: "/products/1_Pluggable_Terminal_Blocks/04_XY_2500_Female_RA_3.81mm.png",
  },
  {
    id: "ptb-05",
    name: "XY 2500 Female R/A 7.62mm",
    categorySlug: "pluggable-terminal-blocks",
    categoryName: "Pluggable Terminal Blocks (Combicon)",
    image: "/products/1_Pluggable_Terminal_Blocks/05_XY_2500_Female_RA_7.62mm.png",
  },
  {
    id: "ptb-06",
    name: "XY 2500 Female ST 5.08/3.81mm",
    categorySlug: "pluggable-terminal-blocks",
    categoryName: "Pluggable Terminal Blocks (Combicon)",
    image: "/products/1_Pluggable_Terminal_Blocks/06_XY_2500_Female_ST_5.08-3.81mm.png",
  },
  {
    id: "ptb-07",
    name: "XY 2500 Male R/A Open 5.08mm",
    categorySlug: "pluggable-terminal-blocks",
    categoryName: "Pluggable Terminal Blocks (Combicon)",
    image: "/products/1_Pluggable_Terminal_Blocks/07_XY_2500_Male_RA_Open_5.08mm.png",
  },
  {
    id: "ptb-08",
    name: "XY 2500 Male R/A Close 5.08mm",
    categorySlug: "pluggable-terminal-blocks",
    categoryName: "Pluggable Terminal Blocks (Combicon)",
    image: "/products/1_Pluggable_Terminal_Blocks/08_XY_2500_Male_RA_Close_5.08mm.png",
  },
  {
    id: "ptb-09",
    name: "XY 2500 Male ST Open 5.08mm",
    categorySlug: "pluggable-terminal-blocks",
    categoryName: "Pluggable Terminal Blocks (Combicon)",
    image: "/products/1_Pluggable_Terminal_Blocks/09_XY_2500_Male_ST_Open_5.08mm.png",
  },
  {
    id: "ptb-10",
    name: "XY 2500 Male ST Close 5.08mm",
    categorySlug: "pluggable-terminal-blocks",
    categoryName: "Pluggable Terminal Blocks (Combicon)",
    image: "/products/1_Pluggable_Terminal_Blocks/10_XY_2500_Male_ST_Close_5.08mm.png",
  },
  {
    id: "ptb-11",
    name: "XY 2500 Male R/A 3.81mm",
    categorySlug: "pluggable-terminal-blocks",
    categoryName: "Pluggable Terminal Blocks (Combicon)",
    image: "/products/1_Pluggable_Terminal_Blocks/11_XY_2500_Male_RA_3.81mm.png",
  },
  {
    id: "ptb-12",
    name: "XY 2500 Male ST 3.81mm",
    categorySlug: "pluggable-terminal-blocks",
    categoryName: "Pluggable Terminal Blocks (Combicon)",
    image: "/products/1_Pluggable_Terminal_Blocks/12_XY_2500_Male_ST_3.81mm.png",
  },
  {
    id: "ptb-13",
    name: "XY 2500 Male R/A 7.62mm",
    categorySlug: "pluggable-terminal-blocks",
    categoryName: "Pluggable Terminal Blocks (Combicon)",
    image: "/products/1_Pluggable_Terminal_Blocks/13_XY_2500_Male_RA_7.62mm.png",
  },
  {
    id: "ptb-14",
    name: "XY 2500 Male ST 7.62mm",
    categorySlug: "pluggable-terminal-blocks",
    categoryName: "Pluggable Terminal Blocks (Combicon)",
    image: "/products/1_Pluggable_Terminal_Blocks/14_XY_2500_Male_ST_7.62mm.png",
  },
  {
    id: "ptb-15",
    name: "2EDGRK Special Male",
    categorySlug: "pluggable-terminal-blocks",
    categoryName: "Pluggable Terminal Blocks (Combicon)",
    image: "/products/1_Pluggable_Terminal_Blocks/15_2EDGRK_Special_Male.png",
  },

  // 2. Terminal Blocks — 12 products
  {
    id: "tb-01",
    name: "XY-126",
    categorySlug: "terminal-blocks",
    categoryName: "Terminal Blocks",
    image: "/products/2_Terminal_Blocks/01_XY-126.png",
  },
  {
    id: "tb-02",
    name: "XY-127",
    categorySlug: "terminal-blocks",
    categoryName: "Terminal Blocks",
    image: "/products/2_Terminal_Blocks/02_XY-127.png",
  },
  {
    id: "tb-03",
    name: "XY-128",
    categorySlug: "terminal-blocks",
    categoryName: "Terminal Blocks",
    image: "/products/2_Terminal_Blocks/03_XY-128.png",
  },
  {
    id: "tb-04",
    name: "XY-129",
    categorySlug: "terminal-blocks",
    categoryName: "Terminal Blocks",
    image: "/products/2_Terminal_Blocks/04_XY-129.png",
  },
  {
    id: "tb-05",
    name: "XY-126-128-129 R/A",
    categorySlug: "terminal-blocks",
    categoryName: "Terminal Blocks",
    image: "/products/2_Terminal_Blocks/05_XY-126-128-129_RA.png",
  },
  {
    id: "tb-06",
    name: "XY-126-128 Red, Black, Grey",
    categorySlug: "terminal-blocks",
    categoryName: "Terminal Blocks",
    image: "/products/2_Terminal_Blocks/06_XY-126-128_Red_Black_Grey.png",
  },
  {
    id: "tb-07",
    name: "XY126-128 in 2.54mm, 3.50mm, 3.81mm",
    categorySlug: "terminal-blocks",
    categoryName: "Terminal Blocks",
    image: "/products/2_Terminal_Blocks/07_XY126-128_2.54mm_3.50mm_3.81mm.png",
  },
  {
    id: "tb-08",
    name: "XY 300",
    categorySlug: "terminal-blocks",
    categoryName: "Terminal Blocks",
    image: "/products/2_Terminal_Blocks/08_XY_300.png",
  },
  {
    id: "tb-09",
    name: "XY-128 7.5mm",
    categorySlug: "terminal-blocks",
    categoryName: "Terminal Blocks",
    image: "/products/2_Terminal_Blocks/09_XY-128_7.5mm.png",
  },
  {
    id: "tb-10",
    name: "XY 129 7.5mm",
    categorySlug: "terminal-blocks",
    categoryName: "Terminal Blocks",
    image: "/products/2_Terminal_Blocks/10_XY_129_7.5mm.png",
  },
  {
    id: "tb-11",
    name: "XY 950",
    categorySlug: "terminal-blocks",
    categoryName: "Terminal Blocks",
    image: "/products/2_Terminal_Blocks/11_XY_950.png",
  },
  {
    id: "tb-12",
    name: "103 45 Degree",
    categorySlug: "terminal-blocks",
    categoryName: "Terminal Blocks",
    image: "/products/2_Terminal_Blocks/12_103_45_Degree.png",
  },

  // 3. FRC Connector & Flat Cables — 11 products
  {
    id: "frc-01",
    name: "Flat Cable 10 Core - 64 Core",
    categorySlug: "frc-connector-flat-cables",
    categoryName: "FRC Connector & Flat Cables",
    image: "/products/3_FRC_Connector_Flat_Cables/01_Flat_Cable_10Core-64Core.png",
  },
  {
    id: "frc-02",
    name: "FRC Female 10 Pin - 64 Pin",
    categorySlug: "frc-connector-flat-cables",
    categoryName: "FRC Connector & Flat Cables",
    image: "/products/3_FRC_Connector_Flat_Cables/02_FRC_Female_10Pin-64Pin.png",
  },
  {
    id: "frc-03",
    name: "FRC Female Grey Colour 10 Pin - 64 Pin",
    categorySlug: "frc-connector-flat-cables",
    categoryName: "FRC Connector & Flat Cables",
    image: "/products/3_FRC_Connector_Flat_Cables/03_FRC_Female_Grey_10Pin-64Pin.png",
  },
  {
    id: "frc-04",
    name: "FRC Box Header ST 10 Pin - 64 Pin",
    categorySlug: "frc-connector-flat-cables",
    categoryName: "FRC Connector & Flat Cables",
    image: "/products/3_FRC_Connector_Flat_Cables/04_FRC_Box_Header_ST_10Pin-64Pin.png",
  },
  {
    id: "frc-05",
    name: "FRC Box Header R/A 10 Pin - 64 Pin",
    categorySlug: "frc-connector-flat-cables",
    categoryName: "FRC Connector & Flat Cables",
    image: "/products/3_FRC_Connector_Flat_Cables/05_FRC_Box_Header_RA_10Pin-64Pin.png",
  },
  {
    id: "frc-06",
    name: "FRC Box Header Grey Colour 10 Pin - 64 Pin",
    categorySlug: "frc-connector-flat-cables",
    categoryName: "FRC Connector & Flat Cables",
    image: "/products/3_FRC_Connector_Flat_Cables/06_FRC_Box_Header_Grey_10Pin-64Pin.png",
  },
  {
    id: "frc-07",
    name: "FRC Female 10 Pin - 64 Pin 2MM",
    categorySlug: "frc-connector-flat-cables",
    categoryName: "FRC Connector & Flat Cables",
    image: "/products/3_FRC_Connector_Flat_Cables/07_FRC_Female_10Pin-64Pin_2MM.png",
  },
  {
    id: "frc-08",
    name: "FRC Box Header 10 Pin - 64 Pin 2mm",
    categorySlug: "frc-connector-flat-cables",
    categoryName: "FRC Connector & Flat Cables",
    image: "/products/3_FRC_Connector_Flat_Cables/08_FRC_Box_Header_10Pin-64Pin_2mm.png",
  },
  {
    id: "frc-09",
    name: "FRC Male Latch Type R/A",
    categorySlug: "frc-connector-flat-cables",
    categoryName: "FRC Connector & Flat Cables",
    image: "/products/3_FRC_Connector_Flat_Cables/09_FRC_Male_Latch_Type_RA.png",
  },
  {
    id: "frc-10",
    name: "FRC Male Latch Type ST",
    categorySlug: "frc-connector-flat-cables",
    categoryName: "FRC Connector & Flat Cables",
    image: "/products/3_FRC_Connector_Flat_Cables/10_FRC_Male_Latch_Type_ST.png",
  },
  {
    id: "frc-11",
    name: "FRC Flat Cable 1mm for 2mm Connector",
    categorySlug: "frc-connector-flat-cables",
    categoryName: "FRC Connector & Flat Cables",
    image: "/products/3_FRC_Connector_Flat_Cables/11_FRC_Flat_Cable_1mm_for_2mm_Connector.png",
  },

  // 4. Berg Strips (Pin Header) & Jumper — 11 products
  {
    id: "berg-01",
    name: "Berg Strips 1x40 ST 2.54mm",
    categorySlug: "berg-strips-jumper",
    categoryName: "Berg Strips (Pin Header) & Jumper",
    image: "/products/4_Berg_Strips_Jumper/01_Berg_Strips_1x40_ST_2.54mm.png",
  },
  {
    id: "berg-02",
    name: "Berg Strips 2x40 ST 2.54mm",
    categorySlug: "berg-strips-jumper",
    categoryName: "Berg Strips (Pin Header) & Jumper",
    image: "/products/4_Berg_Strips_Jumper/02_Berg_Strips_2x40_ST_2.54mm.png",
  },
  {
    id: "berg-03",
    name: "Berg Strips 1x40 R/A 2.54mm All Type",
    categorySlug: "berg-strips-jumper",
    categoryName: "Berg Strips (Pin Header) & Jumper",
    image: "/products/4_Berg_Strips_Jumper/03_Berg_Strips_1x40_RA_2.54mm.png",
  },
  {
    id: "berg-04",
    name: "Berg Strips 2x40 R/A 2.54mm",
    categorySlug: "berg-strips-jumper",
    categoryName: "Berg Strips (Pin Header) & Jumper",
    image: "/products/4_Berg_Strips_Jumper/04_Berg_Strips_2x40_RA_2.54mm.png",
  },
  {
    id: "berg-05",
    name: "Berg Strips 1x40 ST 15mm - 40mm",
    categorySlug: "berg-strips-jumper",
    categoryName: "Berg Strips (Pin Header) & Jumper",
    image: "/products/4_Berg_Strips_Jumper/05_Berg_Strips_1x40_ST_15mm-40mm.png",
  },
  {
    id: "berg-06",
    name: "Berg Strips 2x40 ST 15mm - 40mm",
    categorySlug: "berg-strips-jumper",
    categoryName: "Berg Strips (Pin Header) & Jumper",
    image: "/products/4_Berg_Strips_Jumper/06_Berg_Strips_2x40_ST_15mm-40mm.png",
  },
  {
    id: "berg-07",
    name: "Berg Strips 1x40 ST 2mm - 1.27mm",
    categorySlug: "berg-strips-jumper",
    categoryName: "Berg Strips (Pin Header) & Jumper",
    image: "/products/4_Berg_Strips_Jumper/07_Berg_Strips_1x40_ST_2mm-1.27mm.png",
  },
  {
    id: "berg-08",
    name: "Berg Strips 2x40 ST 2mm - 1.27mm",
    categorySlug: "berg-strips-jumper",
    categoryName: "Berg Strips (Pin Header) & Jumper",
    image: "/products/4_Berg_Strips_Jumper/08_Berg_Strips_2x40_ST_2mm-1.27mm.png",
  },
  {
    id: "berg-09",
    name: "Berg Strips 2x40 R/A 2mm - 1.27mm",
    categorySlug: "berg-strips-jumper",
    categoryName: "Berg Strips (Pin Header) & Jumper",
    image: "/products/4_Berg_Strips_Jumper/09_Berg_Strips_2x40_RA_2mm-1.27mm.png",
  },
  {
    id: "berg-10",
    name: "Berg Strips Gold Plated All Types",
    categorySlug: "berg-strips-jumper",
    categoryName: "Berg Strips (Pin Header) & Jumper",
    image: "/products/4_Berg_Strips_Jumper/10_Berg_Strips_Gold_Plated.png",
  },
  {
    id: "berg-11",
    name: "Jumper",
    categorySlug: "berg-strips-jumper",
    categoryName: "Berg Strips (Pin Header) & Jumper",
    image: "/products/4_Berg_Strips_Jumper/11_Jumper.png",
  },

  // 5. D Sub Connector & Dust Covers — 10 products
  {
    id: "dsub-01",
    name: "D Sub 9 Pin - 78 Pin",
    categorySlug: "d-sub-connector-dust-covers",
    categoryName: "D Sub Connector & Dust Covers",
    image: "/products/5_D_Sub_Dust_Covers/01_D_Sub_9Pin-78Pin.png",
  },
  {
    id: "dsub-02",
    name: "D Sub R/A 9 Pin - 37 Pin",
    categorySlug: "d-sub-connector-dust-covers",
    categoryName: "D Sub Connector & Dust Covers",
    image: "/products/5_D_Sub_Dust_Covers/02_D_Sub_RA_9Pin-37Pin.png",
  },
  {
    id: "dsub-03",
    name: "VGA 15 Pin - 78 Pin",
    categorySlug: "d-sub-connector-dust-covers",
    categoryName: "D Sub Connector & Dust Covers",
    image: "/products/5_D_Sub_Dust_Covers/03_VGA_15Pin-78Pin.png",
  },
  {
    id: "dsub-04",
    name: "PMT Connector 9 Pin - 37 Pin",
    categorySlug: "d-sub-connector-dust-covers",
    categoryName: "D Sub Connector & Dust Covers",
    image: "/products/5_D_Sub_Dust_Covers/04_PMT_Connector_9Pin-37Pin.png",
  },
  {
    id: "dsub-05",
    name: "IDC Connector 9 Pin - 37 Pin",
    categorySlug: "d-sub-connector-dust-covers",
    categoryName: "D Sub Connector & Dust Covers",
    image: "/products/5_D_Sub_Dust_Covers/05_IDC_Connector_9Pin-37Pin.png",
  },
  {
    id: "dsub-06",
    name: "D Sub 9 Pin - 78 Pin White Colour",
    categorySlug: "d-sub-connector-dust-covers",
    categoryName: "D Sub Connector & Dust Covers",
    image: "/products/5_D_Sub_Dust_Covers/06_D_Sub_9Pin-78Pin_White.png",
  },
  {
    id: "dsub-07",
    name: "Plastic Dust Cover 9 Pin - 50 Pin",
    categorySlug: "d-sub-connector-dust-covers",
    categoryName: "D Sub Connector & Dust Covers",
    image: "/products/5_D_Sub_Dust_Covers/07_Plastic_Dust_Cover_9Pin-50Pin.png",
  },
  {
    id: "dsub-08",
    name: "Chrome Dust Cover 9 Pin - 37 Pin",
    categorySlug: "d-sub-connector-dust-covers",
    categoryName: "D Sub Connector & Dust Covers",
    image: "/products/5_D_Sub_Dust_Covers/08_Chrome_Dust_Cover_9Pin-37Pin.png",
  },
  {
    id: "dsub-09",
    name: "Metal Dust Cover 9 Pin - 37 Pin",
    categorySlug: "d-sub-connector-dust-covers",
    categoryName: "D Sub Connector & Dust Covers",
    image: "/products/5_D_Sub_Dust_Covers/09_Metal_Dust_Cover_9Pin-37Pin.png",
  },
  {
    id: "dsub-10",
    name: "Plastic Dust Cover Black 9 Pin - 37 Pin",
    categorySlug: "d-sub-connector-dust-covers",
    categoryName: "D Sub Connector & Dust Covers",
    image: "/products/5_D_Sub_Dust_Covers/10_Plastic_Dust_Cover_Black_9Pin-37Pin.png",
  },

  // 6. Relimate, CPU & RJ Connectors — 8 products
  {
    id: "rcr-01",
    name: "CPU Connector Any Length or Any Wire",
    categorySlug: "relimate-cpu-rj-connectors",
    categoryName: "Relimate, CPU & RJ Connectors",
    image: "/products/6_Relimate_CPU_RJ/01_CPU_Connector_Any_Length.png",
  },
  {
    id: "rcr-02",
    name: "CPU Connector",
    categorySlug: "relimate-cpu-rj-connectors",
    categoryName: "Relimate, CPU & RJ Connectors",
    image: "/products/6_Relimate_CPU_RJ/02_CPU_Connector.png",
  },
  {
    id: "rcr-03",
    name: "Relimate Connector 2510",
    categorySlug: "relimate-cpu-rj-connectors",
    categoryName: "Relimate, CPU & RJ Connectors",
    image: "/products/6_Relimate_CPU_RJ/03_Relimate_Connector_2510.png",
  },
  {
    id: "rcr-04",
    name: "Relimate Connector 2510 Any Length or Any Wire",
    categorySlug: "relimate-cpu-rj-connectors",
    categoryName: "Relimate, CPU & RJ Connectors",
    image: "/products/6_Relimate_CPU_RJ/04_Relimate_Connector_2510_Any_Length.png",
  },
  {
    id: "rcr-05",
    name: "RJ Connector 4P4C",
    categorySlug: "relimate-cpu-rj-connectors",
    categoryName: "Relimate, CPU & RJ Connectors",
    image: "/products/6_Relimate_CPU_RJ/05_RJ_4P4C.png",
  },
  {
    id: "rcr-06",
    name: "RJ Connector 6P4C",
    categorySlug: "relimate-cpu-rj-connectors",
    categoryName: "Relimate, CPU & RJ Connectors",
    image: "/products/6_Relimate_CPU_RJ/06_RJ_6P4C.png",
  },
  {
    id: "rcr-07",
    name: "RJ Connector 6P6C",
    categorySlug: "relimate-cpu-rj-connectors",
    categoryName: "Relimate, CPU & RJ Connectors",
    image: "/products/6_Relimate_CPU_RJ/07_RJ_6P6C.png",
  },
  {
    id: "rcr-08",
    name: "616E Wire 10cm - 15cm",
    categorySlug: "relimate-cpu-rj-connectors",
    categoryName: "Relimate, CPU & RJ Connectors",
    image: "/products/6_Relimate_CPU_RJ/08_616E_Wire_10cm-15cm.png",
  },

  // 7. Buzzers, Fuses & Cell Holder — 7 products
  {
    id: "bfc-01",
    name: "B-10 Buzzer",
    categorySlug: "buzzers-fuses-cell-holder",
    categoryName: "Buzzers, Fuses & Cell Holder",
    image: "/products/7_Buzzers_Fuses_Cell_Holder/01_B-10_Buzzer.png",
  },
  {
    id: "bfc-02",
    name: "B-20 Buzzer",
    categorySlug: "buzzers-fuses-cell-holder",
    categoryName: "Buzzers, Fuses & Cell Holder",
    image: "/products/7_Buzzers_Fuses_Cell_Holder/02_B-20_Buzzer.png",
  },
  {
    id: "bfc-03",
    name: "B-27 Buzzer",
    categorySlug: "buzzers-fuses-cell-holder",
    categoryName: "Buzzers, Fuses & Cell Holder",
    image: "/products/7_Buzzers_Fuses_Cell_Holder/03_B-27_Buzzer.png",
  },
  {
    id: "bfc-04",
    name: "B-27 Buzzer Interrupted",
    categorySlug: "buzzers-fuses-cell-holder",
    categoryName: "Buzzers, Fuses & Cell Holder",
    image: "/products/7_Buzzers_Fuses_Cell_Holder/04_B-27_Buzzer_Interrupted.png",
  },
  {
    id: "bfc-05",
    name: "B-27 Buzzer Musical",
    categorySlug: "buzzers-fuses-cell-holder",
    categoryName: "Buzzers, Fuses & Cell Holder",
    image: "/products/7_Buzzers_Fuses_Cell_Holder/05_B-27_Buzzer_Musical.png",
  },
  {
    id: "bfc-06",
    name: "EI Glass Fuse 20mm - 32mm",
    categorySlug: "buzzers-fuses-cell-holder",
    categoryName: "Buzzers, Fuses & Cell Holder",
    image: "/products/7_Buzzers_Fuses_Cell_Holder/06_EI_Fuse_20mm-32mm.png",
  },
  {
    id: "bfc-07",
    name: "Cell Holder",
    categorySlug: "buzzers-fuses-cell-holder",
    categoryName: "Buzzers, Fuses & Cell Holder",
    image: "/products/7_Buzzers_Fuses_Cell_Holder/07_Cell_Holder.png",
  },
];

const CATEGORY_ORDER: {
  slug: CategorySlug;
  name: string;
  shortName: string;
  representativeImage: string;
}[] = [
  {
    slug: "pluggable-terminal-blocks",
    name: "Pluggable Terminal Blocks (Combicon)",
    shortName: "Pluggable Terminal Blocks",
    representativeImage:
      "/products/1_Pluggable_Terminal_Blocks/03_XY_2500_Female_RA_5.08mm.png",
  },
  {
    slug: "terminal-blocks",
    name: "Terminal Blocks",
    shortName: "Terminal Blocks",
    representativeImage: "/products/2_Terminal_Blocks/01_XY-126.png",
  },
  {
    slug: "frc-connector-flat-cables",
    name: "FRC Connector & Flat Cables",
    shortName: "FRC & Flat Cables",
    representativeImage:
      "/products/3_FRC_Connector_Flat_Cables/05_FRC_Box_Header_RA_10Pin-64Pin.png",
  },
  {
    slug: "berg-strips-jumper",
    name: "Berg Strips (Pin Header) & Jumper",
    shortName: "Berg Strips & Jumper",
    representativeImage:
      "/products/4_Berg_Strips_Jumper/01_Berg_Strips_1x40_ST_2.54mm.png",
  },
  {
    slug: "d-sub-connector-dust-covers",
    name: "D Sub Connector & Dust Covers",
    shortName: "D Sub & Dust Covers",
    representativeImage:
      "/products/5_D_Sub_Dust_Covers/01_D_Sub_9Pin-78Pin.png",
  },
  {
    slug: "relimate-cpu-rj-connectors",
    name: "Relimate, CPU & RJ Connectors",
    shortName: "Relimate, CPU & RJ",
    representativeImage:
      "/products/6_Relimate_CPU_RJ/03_Relimate_Connector_2510.png",
  },
  {
    slug: "buzzers-fuses-cell-holder",
    name: "Buzzers, Fuses & Cell Holder",
    shortName: "Buzzers, Fuses & Cells",
    representativeImage:
      "/products/7_Buzzers_Fuses_Cell_Holder/01_B-10_Buzzer.png",
  },
];

export const CATEGORIES: CategoryInfo[] = CATEGORY_ORDER.map((cat) => ({
  ...cat,
  count: PRODUCTS.filter((p) => p.categorySlug === cat.slug).length,
}));

export const TOTAL_PRODUCTS = PRODUCTS.length;
export const TOTAL_CATEGORIES = CATEGORIES.length;

export function isValidCategorySlug(
  value: string | null | undefined
): value is CategorySlug {
  return CATEGORIES.some((c) => c.slug === value);
}