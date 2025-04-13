import { DISPLAY_LAYOUT } from '@common//constant';
import { useAppSelector } from '@common//customHook/store';
import HighlightDisplayStep from '@components//pages/Home/components/HighLight/components/HighlightStep';
import { Col, Row } from 'antd';
import { selectPreviewMode } from 'redux/preview/selector';
import HighlightGameItem from './HighlightGameItem';

const HighlightGame = ({ data, displayLayout }: { data: any; displayLayout?: string }) => {
  const previewMode = useAppSelector(selectPreviewMode);

  const customRenderItem = ({ index, item }: any) => {
    return <HighlightGameItem item={item} key={index} previewMode={previewMode} />;
  };

  return (
    <>
      {displayLayout === DISPLAY_LAYOUT.STEP ? (
        <HighlightDisplayStep customRender={customRenderItem} itemList={data} />
      ) : (
        <Row gutter={[20, 20]} justify="center">
          {data.slice(0, 3).map((item: any, index: number) => (
            <Col key={index} xs={24} md={8}>
              <HighlightGameItem previewMode={previewMode} item={item} key={index} />
            </Col>
          ))}
        </Row>
      )}
    </>
  );
};
export default HighlightGame;
