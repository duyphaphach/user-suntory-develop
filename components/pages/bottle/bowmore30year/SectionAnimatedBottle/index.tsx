import { Image } from 'antd';
import BottleImage from './../../../../../public/images/bottle.png';

export default function SectionAnimatedBottle() {
  return (
    <section className="section" id="section_bottle">
      <Image preview={false} src={BottleImage} alt="animated bottle" width={776} height={1107} loading="lazy" />
    </section>
  );
}
