import Figure from "../Figure";
import { StyledWrapper, StyledImageWrapper, StyledImage } from "../Wrapper";

const Monkey = () => {
  return (
    <Figure caption="Monochrome monkey. 24x18in. Oil.">
      <StyledWrapper>
        <StyledImageWrapper>
          <StyledImage
            src="/images/monkey-painting.jpeg"
            alt="Monochrome monkey oil painting"
            width={400}
            height={303}
          />
        </StyledImageWrapper>
      </StyledWrapper>
    </Figure>
  );
};

export default Monkey;
