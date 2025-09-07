import { TextInput } from "react-native";
import styled from "styled-components/native";

export const FormRow = styled.View`
  flex-direction: row;
  gap: 8px;
  margin-top: 12px;
`;
export const StyledInput = styled(TextInput)`
  flex: 1;
  padding: 12px;
  border-radius: 12px;
  background: #fff;
  border: 1px solid #d0d5dd;
`;
export const Row = styled.TouchableOpacity<{ $completed?: boolean }>`
  padding: 12px 14px;
  border-radius: 14px;
  background: ${({ $completed }) => ($completed ? "#e8f6ff" : "#f7f9fc")};
  flex-direction: row;
  align-items: center;
  justify-content: space-between;
`;
export const SmallButton = styled.TouchableOpacity`
  padding: 8px 12px;
`;
export const Separator = styled.View`
  height: 8px;
`;
