import styled from "styled-components";

interface ContainerProps {
  showCart: Boolean;
}

export const Container = styled.aside<ContainerProps>`
  position: fixed;
  top: 0;
  right: ${(props) => (props.showCart ? "0" : "-350px")};

  width: 350px;
  height: 100vh;
  background-color: white;
  padding: 2rem;
  box-shadow: -5px 0 15px rgba(0, 0, 0, 0.25);
  transition: right 0.5s;

display: flex;
  flex-direction: column;

`;

export const Title = styled.h1``;

export const CartProductsList = styled.ul`
  padding: 2rem 0;
  list-style: none;

  display: flex;
  flex-direction: column;
  gap: 1rem;

  /* Área rolável */
  overflow-y: auto;
  max-height: 70vh; /* limite de altura dentro do aside */
  scrollbar-width: thin; /* Firefox */
  scrollbar-color: #888 transparent; /* Firefox */

  /* Para Chrome, Safari e Edge */
  &::-webkit-scrollbar {
    width: 6px;
  }

  &::-webkit-scrollbar-thumb {
    background-color: #888;
    border-radius: 10px;
  }

  &::-webkit-scrollbar-thumb:hover {
    background-color: #555;
  }
`;

export const CartProductItem = styled.li`
  margin-top: auto;
  padding-top: 1rem;
  border-top: 1px solid #ddd;
  font-size: 1.1rem;
`;

export const CartTotal = styled.strong``;
