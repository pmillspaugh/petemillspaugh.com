import { ReactNode } from "react";
import styled from "styled-components";
import AllTrails from "./gallery/AllTrails";
import Porkbun from "./gallery/Porkbun";
import MapNotes from "./gallery/MapNotes";
import GraceHopper from "./gallery/GraceHopper";
import DunningKruger from "./gallery/DunningKruger";
import Battleship from "./gallery/Battleship";
import Mandelbrot from "./gallery/Mandelbrot";
import Mercantile from "./gallery/Mercantile";
import CRUD from "./gallery/CRUD";
import CodePacman from "./gallery/CodePacman";
import CodeMeme from "./gallery/CodeMeme";
import Books2025 from "./gallery/Books2025";
import Elephant from "./gallery/Elephant";
import Monkey from "./gallery/Monkey";

interface FigureProps {
  caption: string;
  children: ReactNode;
}

const Figure = ({ caption, children }: FigureProps) => {
  return (
    <StyledFigure>
      {children}
      <StyledFigcaption>{caption}</StyledFigcaption>
    </StyledFigure>
  );
};

const StyledFigure = styled.figure`
  margin: 48px 0px;
`;

const StyledFigcaption = styled.figcaption`
  font-family: var(--font-open-sans), sans-serif;
  font-size: 0.875rem;
  font-style: italic;
  text-align: center;
  padding-top: 16px;
  color: var(--date-text-color);

  @media (min-width: 1200px) {
    font-size: 1rem;
  }
`;

Figure.AllTrails = AllTrails;
Figure.Porkbun = Porkbun;
Figure.MapNotes = MapNotes;
Figure.GraceHopper = GraceHopper;
Figure.DunningKruger = DunningKruger;
Figure.Battleship = Battleship;
Figure.Mandelbrot = Mandelbrot;
Figure.Mercantile = Mercantile;
Figure.CRUD = CRUD;
Figure.CodePacman = CodePacman;
Figure.CodeMeme = CodeMeme;
Figure.Books2025 = Books2025;
Figure.Elephant = Elephant;
Figure.Monkey = Monkey;

export default Figure;
