export {};
declare global {
  type StaticImageData = {
    src: string;
    height: number;
    width: number;
    blurDataURL?: string;
  };
  interface Window {
    cardano: any;
    fnames: string[];
    ftypes: string[];
    $mcj: any;
    jQuery: any;
  }
}
declare let fnames: string[];
declare let ftypes: string[];
declare let $mcj: any;
