import styled from 'styled-components';
import { BreakPoint } from 'styles';

export type StyleProps = { perRows: number; rowGap: number; columnGap: number };

export const StyledListItemCollection = styled.div<StyleProps>`
  display: grid;
  grid-template-columns: repeat(${({ perRows }) => perRows}, minmax(0, 1fr));
  column-gap: ${({ rowGap }) => rowGap && `${rowGap}px`};
  row-gap: ${({ columnGap }) => columnGap && `${columnGap}px`};

  @media (max-width: ${BreakPoint.desktop_max}) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: ${BreakPoint.mobile_max}) {
    max-width: 800px;
    grid-template-columns: repeat(1, minmax(0, 1fr));
  }
`;
