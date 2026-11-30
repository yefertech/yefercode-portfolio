// Brand accents derived from the existing vector marks. Light/dark inks are contrast-adjusted.
export type ProjectIdentity={slug:string;ink:string;signal:string;darkInk:string;darkSignal:string;group:string};
export const projectIdentities:Record<string,ProjectIdentity>={
  "Gobernux": {
    "slug": "gobernux",
    "ink": "#004879",
    "signal": "#FFCC00",
    "darkInk": "#8BCDF8",
    "darkSignal": "#FFDA58",
    "group": "gov"
  },
  "Ventanix": {
    "slug": "ventanix",
    "ink": "#1928B7",
    "signal": "#6575FF",
    "darkInk": "#A8B0FF",
    "darkSignal": "#8493FF",
    "group": "gov"
  },
  "TerrUX": {
    "slug": "terrux",
    "ink": "#145C39",
    "signal": "#91C9A6",
    "darkInk": "#8BD7A6",
    "darkSignal": "#B7E6C6",
    "group": "gov"
  },
  "Nexus": {
    "slug": "nexus",
    "ink": "#0B3466",
    "signal": "#EAD2AB",
    "darkInk": "#8AB9F5",
    "darkSignal": "#EAD2AB",
    "group": "gov"
  },
  "IRIS": {
    "slug": "iris",
    "ink": "#7634BA",
    "signal": "#007BFF",
    "darkInk": "#D1A0FF",
    "darkSignal": "#65B2FF",
    "group": "security"
  },
  "Inventux": {
    "slug": "inventux",
    "ink": "#0B6B47",
    "signal": "#20BD6B",
    "darkInk": "#65DDA3",
    "darkSignal": "#56DF99",
    "group": "gov"
  },
  "SedeUX": {
    "slug": "sedeux",
    "ink": "#006D99",
    "signal": "#00CB91",
    "darkInk": "#65D5FF",
    "darkSignal": "#50E9B7",
    "group": "automation"
  },
  "Don Cívico Digital": {
    "slug": "don-civico",
    "ink": "#176E36",
    "signal": "#56DF76",
    "darkInk": "#78E79A",
    "darkSignal": "#B7F5C5",
    "group": "security"
  },
  "Umbral": {
    "slug": "umbral",
    "ink": "#006B79",
    "signal": "#00C89B",
    "darkInk": "#64DECB",
    "darkSignal": "#80F04F",
    "group": "education"
  }
};
export function projectIdentity(name:string):ProjectIdentity{return projectIdentities[name]??{slug:'default',ink:'#0964DC',signal:'#00B5E1',darkInk:'#7CDDF2',darkSignal:'#00B5E1',group:'other'};}
