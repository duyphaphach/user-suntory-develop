import React, { useEffect } from 'react';
import Head from 'next/head';
import Link from 'next/link';
import { handleDynamicUrl, WEB_URL } from '@common//constant/url';
import { useAppSelector } from '@common//customHook/store';
import { selectStoreInfo } from 'redux/preference/selector';
import { Checkbox } from 'antd';

const MailchimpForm: React.FC = () => {
  const storeInfo = useAppSelector(selectStoreInfo);
  useEffect(() => {
    const script = document.createElement('script');
    script.src = 'https://s3.amazonaws.com/downloads.mailchimp.com/js/mc-validate.js';
    script.async = true;
    script.onload = () => {
      (function ($: any) {
        window.fnames = [];
        window.ftypes = [];
        window.fnames[0] = 'EMAIL';
        window.ftypes[0] = 'email';
        window.fnames[1] = 'FNAME';
        window.ftypes[1] = 'text';
        window.fnames[6] = 'MESSAGE';
        window.ftypes[6] = 'text';
        window.fnames[2] = 'LNAME';
        window.ftypes[2] = 'text';
        window.fnames[3] = 'ADDRESS';
        window.ftypes[3] = 'address';
        window.fnames[4] = 'PHONE';
        window.ftypes[4] = 'phone';
      })(window.jQuery);
      window.$mcj = window.jQuery.noConflict(true);
    };

    document.body.appendChild(script);

    return () => {
      document.body.removeChild(script);
    };
  }, []);

  return (
    <>
      <Head>
        <link href="//cdn-images.mailchimp.com/embedcode/classic-061523.css" rel="stylesheet" type="text/css" />
      </Head>
      <div id="mc_embed_signup">
        <form
          action="https://suntory.us17.list-manage.com/subscribe/post?u=f96aef1ce3d7f39b4ad8b1867&amp;id=06d6d7839b&amp;f_id=009f65e0f0"
          method="post"
          id="mc-embedded-subscribe-form"
          name="mc-embedded-subscribe-form"
          className="validate"
          target="_blank"
          noValidate
        >
          <div id="mc_embed_signup_scroll">
            <div className="contact-us">
              <div className="contact-us__title">Contact US</div>
              <div className="contact-us__description">
                Inquire about unlocking your exclusive Château Lagrange experience, or simply connect with us to learn
                more.
              </div>
              <div className="mc-field-group">
                <div className="mc-field-group">
                  <label htmlFor="mce-FNAME">Name</label>
                  <input type="text" name="FNAME" className="required" id="mce-FNAME" required />
                </div>
                <label htmlFor="mce-EMAIL">Email</label>
                <input type="email" name="EMAIL" className="required email" id="mce-EMAIL" required />
              </div>
              <div className="mc-field-group">
                <label htmlFor="mce-MESSAGE">Message</label>
                <textarea
                  name="MESSAGE"
                  className="required"
                  id="mce-MESSAGE"
                  required
                  placeholder="Type your message..."
                />
              </div>
              <div id="mce-responses" className="clear">
                <div className="response" id="mce-error-response" style={{ display: 'none' }}></div>
                <div className="response" id="mce-success-response" style={{ display: 'none' }}></div>
              </div>
              <div aria-hidden="true" style={{ position: 'absolute', left: '-5000px' }}>
                <input type="text" name="b_f96aef1ce3d7f39b4ad8b1867_06d6d7839b" tabIndex={-1} value="" />
              </div>
              {/* <Checkbox>
                {
                  <span>
                    I accept the{' '}
                    <Link href={handleDynamicUrl(storeInfo?.domain, `${WEB_URL.TERMS_OF_SERVICE}`)}>
                      <span className="term-contact-us">Terms</span>
                    </Link>
                  </span>
                }
              </Checkbox> */}
              <div className="clear">
                <input type="submit" name="subscribe" id="mc-embedded-subscribe" className="button" value="SUBMIT" />
              </div>
            </div>
          </div>
        </form>
      </div>
    </>
  );
};

export default MailchimpForm;
