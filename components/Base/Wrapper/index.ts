import styled from 'styled-components';

export default styled.div<{
  direction?: string;
  items?: any;
  horizontalGap?: number;
  fullWidth?: boolean;
  verticalGap?: any;
  align?: string;
}>`
  display: grid;
  align-items: ${({ align }) => (align ? align : 'flex-start')};
  grid-template-columns: ${({ direction, items }): any => {
    const itemList = items ? Object.values(items) : [];
    return direction === 'HZ'
      ? itemList.reduce((acc: any, cur: any) => {
          const { span, fullWidth } = cur;
          if (fullWidth) {
            return acc;
          }

          if (!span) {
            return (acc += '1fr ');
          } else if (typeof span === 'number') {
            return (acc += `${span}fr` + ' ');
          } else {
            return (acc += 'auto' + ' ');
          }
        }, '')
      : 'auto';
  }};
  grid-column-gap: ${({ horizontalGap }) => (horizontalGap ? `${horizontalGap}px` : 0)};
  grid-row-gap: ${({ verticalGap }) => (verticalGap ? `${verticalGap}px` : 0)};
  ${({ fullWidth }) => {
    return fullWidth && `grid-column: -1 / 1;`;
  }}
`;
