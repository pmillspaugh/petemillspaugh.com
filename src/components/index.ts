import Link from "next/link";
import { CH } from "@code-hike/mdx/components";

import Blockquote from "./Blockquote";
import Code from "./Code";
import { heading } from "./H";
import P from "./P";
import A from "./A";
import Details from "./Details";
import Ol from "./Ol";
import Ul from "./Ul";
import Sup from "./Sup";
import Hr from "./Hr";
import Highlight from "./Highlight";

import AudioSwitch from "./AudioSwitch";
import Callout from "./Callout";
import Figure from "./Figure";
import ForgettingCurve from "./ForgettingCurve";
import MalleableGarden from "./MalleableGarden";
import Transcription from "./Transcription";
import ValTownButton from "./ValTownButton";

export const components = {
  // native HTML elements
  blockquote: Blockquote,
  code: Code,
  h2: heading("h2"),
  h3: heading("h3"),
  p: P,
  a: A,
  ol: Ol,
  ul: Ul,
  hr: Hr,
  // custom components
  Sup,
  Highlight,
  AudioSwitch,
  Callout,
  Details,
  Figure,
  ForgettingCurve,
  MalleableGarden,
  Transcription,
  ValTownButton,
  // external components
  CH,
  Link,
};
