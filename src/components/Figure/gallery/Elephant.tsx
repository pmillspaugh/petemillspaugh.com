import Figure from "../Figure";
import { StyledWrapper, StyledImageWrapper, StyledImage } from "../Wrapper";

const Elephant = () => {
  return (
    <Figure caption="Elephant on the wall. 3x5ft (ish) frame">
      <StyledWrapper>
        <StyledImageWrapper>
          <StyledImage
            src="/images/elephant-drawing.jpeg"
            alt="Elephant drawing on a wall"
            width={400}
            height={599}
          />
        </StyledImageWrapper>
      </StyledWrapper>
    </Figure>
  );
};

export default Elephant;
