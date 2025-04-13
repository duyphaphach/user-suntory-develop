import { Col } from 'antd';
import styled from 'styled-components';
import { BreakPoint } from 'styles';

const { ultra_tablet_max } = BreakPoint;

export const StyledContainer = styled.div<any>`
  order: ${({ order }: any) => order && order};
`;

export const StyledColMore = styled<any>(Col)`
  order: ${({ order }: any) => order && order};

  .collection__item--wrap {
    ${({ order }: any) => {
      return (
        order > 1 &&
        `
        margin-left: auto;
        cursor: pointer;
      `
      );
    }};
  }
`;

export const StyledCol = styled<any>(Col)`
  order: ${({ order }: any) => order && order};
  ${({ order }: any) => {
    return (
      order > 1 &&
      `
        flex: initial;
        margin-left: auto;
      `
    );
  }}
  ${({ hasmoreitem }: any) => {
    return (
      !hasmoreitem &&
      `
        margin: 0 auto;
      `
    );
  }}

  @media (max-width: ${ultra_tablet_max}) {
    ${({ hasmoreitem }: any) => {
      return (
        !hasmoreitem &&
        `
          max-width: none;
          flex: auto;
          grid-template-columns: repeat(2, 1fr) !important;

          .highlight__info {
            max-width: none;
          }
        `
      );
    }}
  }
`;
