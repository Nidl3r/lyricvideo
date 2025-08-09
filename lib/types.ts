export type Word = { w: string; t: number };
export type LyricLine = {
  id: string;
  line: string;
  tStart: number;
  tEnd: number;
  words?: Word[];
};
export type Background =
  | { type: 'solid'; color: string }
  | { type: 'gradient'; from: string; to: string }
  | { type: 'image'; url: string }
  | { type: 'video'; url: string }
  | { type: 'lottie'; url: string };
export type Style = {
  template: 'CleanMinimal'|'BoldKinetic'|'NeonWave';
  fontFamily: string;
  primaryColor: string;
  accentColor: string;
  stroke?: boolean;
  shadow?: boolean;
  background?: Background;
};
export type Project = {
  projectId: string;
  title: string;
  audio: { url: string; duration: number };
  lyrics: LyricLine[];
  style: Style;
};
