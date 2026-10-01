import styled from "styled-components";

const Row = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.8rem;
`;

const Label = styled.label`
  font-weight: 500;
`;

function FormRowVertical({ label, children }) {
  return (
    <Row>
      {label && <Label htmlFor={children.props.id}>{label}</Label>}
      {children}
    </Row>
  );
}

export default FormRowVertical;
