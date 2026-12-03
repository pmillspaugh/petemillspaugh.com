import Figure from "../Figure";
import { StyledWrapper, StyledImageWrapper, StyledImage } from "../Wrapper";

const Books2025 = () => {
  return (
    <Figure caption="">
      <StyledWrapper>
        <StyledImageWrapper>
          <StyledImage
            src="/images/books-2025.png"
            alt="Chart showing 3.5 million self-published books in 2025 and 640k traditionally published"
            width={1566}
            height={696}
          />
        </StyledImageWrapper>
      </StyledWrapper>
    </Figure>
  );
};

export default Books2025;
