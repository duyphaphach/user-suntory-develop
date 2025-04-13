import { handleDynamicUrl, WEB_URL } from '@common//constant/url';
import { useAppSelector } from '@common//customHook/store';
import Layout from '@components//Layout';
import withServerSideProps from 'hoc/serverSideProps';
import { GetServerSideProps } from 'next';
import { withTranslation, useTranslation } from 'next-i18next';
import arrow_next from 'public/svg/arrow_next.svg';
import { selectStoreInfo } from 'redux/preference/selector';
function PrivacyPolicy() {
  const store = useAppSelector(selectStoreInfo);
  return (
    <Layout>
      <div className="privacy-policy">
        <div className="bread-crumbs">
          <a href={handleDynamicUrl(store?.domain, '')}>Home</a>
          <img className="icon-arrow" src={arrow_next} />
          <a href={handleDynamicUrl(store?.domain, `${WEB_URL.PRIVACY_POLICY}`)}>Privacy Policy</a>
        </div>
        <div className="page-title">Privacy Policy</div>
        <div className="text-content">
          We, Suntory Asia Pte Ltd (hereinafter referred to as &quot;we&quot; or &quot;Road to Dreams&quot;), are happy
          about your interest in our platform for the sale or giving away of Suntory non-fungible tokens (NFTs)
          (hereinafter referred to as the &quot;Online Service&quot;). We take the protection of your personal data very
          seriously. Your personal data will be processed exclusively in accordance with the statutory provisions of
          data protection law, in particular the General Data Protection Regulation (hereinafter referred to as
          &quot;GDPR&quot;) and Singapore PDPA.
        </div>
        <div className="text-content">
          With this Privacy Policy, we inform you about the processing of your personal data and about your rights as a
          data subject as affected in connection with the Online Service. If we refer to this Privacy Policy from
          external social media profiles, the following explanations apply only insofar as the processing takes place in
          our area of responsibility and insofar as no more specific and therefore prior information on data protection
          is provided in the context of such social media profiles.
        </div>
        <div className="container-content">
          <div className="container-content-title">1. Controller And Data Protection Officer</div>
          <div className="text-content">
            Responsible for the data processing as controller in terms of data protection law is:
          </div>
          <div className="text-content">
            Suntory Business Expert APAC Pte. Ltd <br /> 128 Beach Road #12-01 Guoco Midtown Office, Singapore
          </div>
          <div className="text-content">
            If you have any questions or suggestions regarding data protection, please feel free to contact us. You can
            reach our data protection officer as follows:
          </div>
          <div className="text-content">
            Suntory Business Expert APAC Pte. Ltd
            <br />
            128 Beach Road #12-01 Guoco Midtown Office, Singapore
          </div>

          <div className="container-content-title">2. Subject Of Data Protection</div>
          <div className="text-content">
            The subject of data protection is the protection of personal data. This is all information relating to an
            identified or identifiable natural person (so-called data subject). This includes information such as name,
            postal address, email address, wallet address or telephone number, but also other information that may be
            generated when using the Online Service, in particular information about the beginning, end and extent of
            use as well as the transmission of your IP address.
          </div>

          <div className="container-content-title">3. Purposes and legal basis of data processing</div>
          <div className="text-content">
            The provision of personal data by you may be required by law or contract or may be necessary for the
            conclusion of a contract. We will point it out separately if you are obliged to provide personal data and
            what possible consequences the non-supply would then have (e.g. a loss of claims or our position not to
            provide the requested service without providing certain information).
          </div>
          <div className="text-content">
            The use of the Online Service is generally possible without registration. The use of individual functions
            may require prior registration. Even if you use the Online Service without registration, personal data may
            still be processed.
          </div>
          <div className="container-content-title-child">
            3.1 Performance of a contract and pre-contractual measures
          </div>
          <div className="text-content-top">
            We process your personal data if this is necessary for the performance of a contract to which you are a
            party or for the implementation of pre-contractual measures taken in response to your request. The data
            processing is based on Article 6 paragraph 1 letter b) GDPR. The purposes of processing include enabling the
            use of our specific products and services within the scope of the Online Service. Please also note the
            details in the Online Service`s Terms and Conditions and in respective documents describing our products and
            services further to this Privacy Policy.
          </div>
          <div className="text-content">
            In particular, these are the following functions: <br />
            Registration of an account (digital contract): Registration is not possible without the mandatory data. The
            mandatory data required for registration are marked with an &quot;*&quot; in the respective input field.
            When creating an account, you may have the option of voluntarily providing additional information. Please
            note that these details are not required for registration and that you alone decide whether you wish to
            provide us with these details. The data you provide will be used by us to create your account and to
            identify you later on each login. You can delete your account at any time.
          </div>
          <div className="text-content">
            Purchase of NFTs: Purchases are facilitated in accordance with the Online Service`s Terms and Conditions. We
            will process the information required to execute the purchasing process as described in the Online Service`s
            Terms and Conditions.
          </div>
          <div className="text-content">
            Please note that:
            <br />
            <ul className="list-disc">
              <li>
                A purchase may require a KYC/KYT verification and/or check with sanctions lists; such procedures are
                facilitated via respective service providers acting as processors under our control that you may be
                directed to; we will use the results as required under the Online Service`s Terms and Conditions;
              </li>
              <li>
                the processing of details pertaining to the smart contract allocating ownership to the NFTs are
                facilitated and controlled by the Ethereum blockchain network and its providers;
              </li>
              <li>
                the processing of the transaction of cryptocurrency (ETH) and the storage of the allocated NFTs in your
                digital wallet are facilitated and controlled by your respective service provider;
              </li>
              <li>
                given the particularities of smart contracts, your digital wallet public address will be made publicly
                visible when you engage in a transaction and certain personal data (including your user name for the
                Online Service and your digital wallet public address) will be embedded into the purchased NFTs and will
                be stored for as long as the underlying distributed ledger technology operates
              </li>
            </ul>
          </div>
          <div className="container-content-title-child">
            3.2 Performance of a contract and pre-contractual measures
          </div>
          <div className="text-content-top">
            We process your personal data to comply with legal obligations to which we are subject. The data processing
            is based on Article 6 paragraph 1 letter c) GDPR. These obligations may arise, for example, from commercial,
            tax, money laundering, financial or criminal law. The purposes of the processing result from the respective
            legal obligation; as a rule, the processing serves the purpose of complying with state control and
            information obligations.
          </div>
          <div className="container-content-title-child">3.3 Safeguarding of legitimate interests</div>
          <div className="text-content-top">
            We also process your personal data to pursue the legitimate interests of ourselves or third parties, unless
            your rights, which require the protection of your personal data, outweigh these interests. The data
            processing is based on Article 6 paragraph 1 letter f) GDPR. The processing to safeguard legitimate
            interests is carried out for the following purposes or to safeguard the following interests.
          </div>
          <ul className="list-disc">
            <li>
              Further development of products, services and support offers as well as other measures to control business
              transactions and processes;
            </li>
            <li>Improvement of product quality, elimination of errors and malfunctions;</li>
            <li>Handling of non-contractual inquiries and concerns;</li>
            <li>
              Ensuring legally compliant actions, prevention of and protection against legal violations (especially
              criminal offences), assertion of and defence against legal claims, internal and external compliance
              measures;
            </li>
            <li>
              Ensuring availability, operation and security of technical systems as well as technical data management;
            </li>
            <li>Answering and evaluation of contact requests and feedback</li>
          </ul>
          <div className="text-content">
            When you call up the Online Service, data relating to your end device and your use of the online offer are
            processed and stored in a so called log file. This concerns in particular technical data such as date and
            time of access, duration of the visit, type of terminal device, operating system used, functions used,
            amount of data sent, IP address and referrer URL. We process this data to ensure technical operation and to
            determine and eliminate faults. We also use the data contained in the log file to track and understand the
            use of the Online Service (number of users, duration of use, use of certain functions, referring websites,
            etc.). In doing so, we pursue the interest of permanently ensuring technical operability and improving the
            Online Service. We do not use this data for the purpose of drawing conclusions about your person.
          </div>
          <div className="container-content-title-child">3.4 Consent</div>
          <div className="text-content-top">
            We process your personal data on the basis of corresponding consent. The data processing is based on Article
            6 paragraph 1 letter a) GDPR. If you give your consent, it is always for a specific purpose; the purposes of
            processing are determined by the content of your declaration of consent. You may revoke any consent you have
            given at any time, without affecting the legality of the processing that has taken place on the basis of the
            consent until revocation.
          </div>
          <div className="container-content-title-child">3.5 Change of purpose</div>
          <div className="text-content-top">
            If we process your personal data for a purpose other than that for which the data was collected, beyond the
            scope of a corresponding consent or a mandatory legal basis, we will take into account, in accordance with
            Article 6 paragraph 4 GDPR, the compatibility of the original and the now pursued purpose, the nature of the
            personal data, the possible consequences of further processing for you and the guarantees for the protection
            of the personal data.
          </div>
          <div className="container-content-title-child">3.6 Profiling</div>
          <div className="text-content-top">
            We do not carry out automated decision making or profiling in accordance with Article 22 GDPR. Profiling is
            only carried out to protect our legitimate interests as described above.
          </div>

          <div className="container-content-title">4. Access Authorizations In The End Device</div>
          <div className="text-content">
            To the extent functions of the Online Service require the granting of authorization to access your end
            device (e.g. for push notifications), the granting of these authorizations is voluntary. However, if you
            wish to use the corresponding functions, you must grant the appropriate authorizations, otherwise you will
            not be able to use these functions. The permissions remain active as long as you have not reset them in your
            device by deactivating the respective setting.
          </div>

          <div className="container-content-title">5. Cookies And Comparable Technologies</div>
          <div className="text-content">
            We use cookies and comparable technologies in connection with the Online Service which serve to communicate
            with your end device and exchange stored information (hereinafter collectively referred to as
            &quot;Cookies&quot;). These Cookies are primarily used to make the functions of the Online Service usable.
            General examples in which the use of Cookies is technically required in this sense are the storage of a
            language selection, login data or a shopping or watch list. Accordingly, technically required Cookies may be
            used by us to enable the processing described in section 3.1 and to ensure the proper and secure operation
            of the Online Service. The data processing is then carried out on the basis of Article 6 paragraph 1 letters
            b) and f) GDPR, as it is necessary to implement the functions you have selected or to protect our legitimate
            interest in the functionality of the Online Service.
          </div>

          <div className="text-content">
            Insofar as we should also use Cookies in order to analyse the use of the Online Service and to be able to
            target it to your interests and, if necessary, to provide you with interest-based content and
            advertisements, this is done exclusively on the basis of your voluntary consent in accordance with Article 6
            paragraph 1 letter a) GDPR. You will then have the opportunity to make the appropriate settings within the
            Online Service via the consent management. You may revoke any consent you have given at any time with effect
            for the future. Further information on Cookies and their function in detail as well as on setting and
            revocation options can be found directly in the corresponding areas of the consent management. Please note
            that we only make available the consent management in the context of the Online Service if, in addition to
            the above-mentioned technically required Cookies, consent- based Cookies are to be used.
          </div>
          <div className="text-content">
            If you do not wish to use Cookies in general, you can also prevent their storage by adjusting the settings
            of your end device accordingly. Stored Cookies can be deleted at any time in the system settings of your
            terminal device. Please note that blocking certain types of Cookies can lead to impaired use of the Online
            Service
          </div>

          <div className="container-content-title">6. Integrated Third-Party Services</div>
          <div className="text-content">
            Insofar as we integrate services of other providers within the scope of the Online Service in order to
            provide you with certain content or functions and we process personal data in the process, this is done on
            the basis of Article 6 paragraph 1 letters b) and f) GDPR. This is because the data processing is then
            necessary to implement the functions you have selected or to protect our legitimate interest in an optimal
            range of functions of the Online Service. Insofar as Cookies may be used within the scope of these
            third-party services, the statements under Section 5 apply. Please also refer to the privacy policy of the
            respective third-party provider with regard to the third-party services.
          </div>
          <div className="text-content">
            Services of other providers which we integrate or to which we refer are provided by the respective third
            parties. We have no influence on the content and function of the third-party services and are generally not
            responsible for the processing of your personal data by their providers, unless the third-party services are
            completely designed on our behalf and then integrated by us on our own responsibility. Insofar as the
            integration of a third-party service results in us establishing joint processes with its provider, we will
            define with this provider in an agreement on joint controllership pursuant to Article 26 GDPR how the
            respective tasks and responsibilities in the processing of personal data are structured and who fulfils
            which data protection obligations.
          </div>
          <div className="text-content">
            Unless otherwise stated, profiles on social media are generally only included in the Online Service as a
            link to the corresponding third-party services. After clicking on the integrated text/image link, you will
            be redirected to the offer of the respective social media provider. After the redirection, personal data may
            be collected directly by the third-party provider. If you are logged in to your user account of the
            respective social media provider, the provider may be able to assign the collected information of the
            specific visit to your personal user account. If you interact via a &quot;share&quot; button of the
            respective social media provider, this information can be stored in the personal user account and published
            if necessary. If you want to prevent the collected information from being assigned directly to your user
            account, you must log out before clicking the included text/image link.
          </div>

          <div className="container-content-title">
            7. Sources And Categories Of Data In Case Of Third Party Collection
          </div>
          <div className="text-content">
            We may process personal data that we receive from third parties. Below you will find an overview of the
            corresponding sources and the categories of data obtained from these sources:<br></br>
            <ul className="list-disc ">
              <li>
                Suntory Group Companies such as &lt;name of companies&gt;: Information on your details as a Suntory
                customer (e.g. via your Suntory ID);
              </li>
              <li>
                Third-party cooperation partners: Information on your participation and requested events/functionalities
                (to the extent respective events/functionalities under cooperation are offered);
              </li>
              <li>
                Service providers required to execute the processing described in Section 3: Information on the results
                of the KYC/KYT and sanctions list procedures, and information pertaining to the cryptocurrency
                transactions in the course of purchases
              </li>
            </ul>
          </div>
          <div className="container-content-title">8. Receipient Of Personal Data</div>
          <div className="text-content">
            Within our company, only those persons who need your personal data for the respective purposes mentioned
            have access to it. Your personal data will only be passed on to external recipients if we have legal
            permission to do so or have your consent. Below you will find an overview of the corresponding recipients:
          </div>
          <div className="text-content">
            Commissioned processors: Suntory Group Companies such as &lt;name of companies&gt;, or external service
            providers, for example in the areas of technical infrastructure and maintenance as well as KYC/KYT and
            sanctions list procedures, which are carefully selected and reviewed. The processors may only use the data
            in accordance with our instructions;
          </div>
          <div className="text-content">
            Public bodies: Authorities and state institutions, such as tax authorities, public prosecutors&apos; offices
            or courts, to which we (must) transfer personal data, e.g. to fulfil legal obligations or to protect
            legitimate interests;
          </div>
          <div className="text-content">
            Cooperation partners: Suntory Group Companies such as &lt;name of companies&gt;, or third-party cooperation
            partners (to the extent respective events/functionalities under cooperation are offered);
          </div>
          <div className="text-content">
            Independent service providers: Service providers required to execute the processing described in Section 3,
            in particular the cryptocurrency transactions in the course of purchases.
          </div>

          <div className="container-content-title">9. Data Processing In Third Countries</div>
          <div className="text-content">
            If a data transfer takes place to entities whose registered office or place of data processing is not
            located in a member state of the European Union, another state party to the Agreement on the European
            Economic Area or a state for which an adequate level of data protection has been determined by a decision of
            the European Commission, we will ensure prior to the transfer that either the data transfer is covered by a
            statutory permit, that guarantees for an adequate level of data protection with regard to the data transfer
            are in place (e.g., through the agreement of contractual warranties, officially recognized regulations or
            binding internal data protection regulations at the recipient), or that you have given your consent to the
            data transfer. If the data is transferred on the basis of Articles 46, 47 or 49 paragraph 1, subparagraph 2
            GDPR, you can obtain from us a copy or reference to the availability of the guarantees for an adequate level
            of data protection in relation to the data transfer. Please use the information provided under Section 1.
          </div>

          <div className="container-content-title">10. Storage duration, erasure of data</div>
          <div className="text-content">
            We store your personal data, if there is legal permission to do so, only as long as necessary to achieve the
            intended purposes or as long as you have not revoked your consent. In the event of an objection to
            processing, we will delete your personal data, unless further processing is still permitted by law. We will
            also delete your personal data if we are obliged to do so for other legal reasons. Applying these general
            principles, we will usually delete your personal data immediately after the legal permission has ceased to
            apply and provided that no other legal basis (e.g. commercial and tax law retention periods) intervenes.
          </div>
          <ul className="list-disc ">
            <li>If the latter applies, we will delete the data after the other legal basis has ceased to apply;</li>
            <li>
              If your personal data is no longer required for the purposes we pursue and no other legal basis (e.g.
              commercial and tax law retention periods) intervenes. If the latter is the case, we will delete the data
              after the other legal basis has ceased to apply.
            </li>
          </ul>

          <div className="container-content-title">11. Rights Of Data Subjects</div>
          <div className="text-content">
            Right to access: You have the right to receive information about your personal data stored by us.
          </div>
          <div className="text-content">
            Right to rectification and erasure: You can demand that we correct incorrect data and, if the legal
            requirements are met, delete your data.
          </div>
          <div className="text-content">
            Restriction of processing: You can demand that we restrict the processing of your data, provided that the
            legal requirements are met.
          </div>
          <div className="text-content">
            Data portability: If you have provided us with data on the basis of a contract or consent, you may, if the
            legal requirements are met, demand that the data you have provided us with are handed over in a structured,
            common and machine-readable format or that we transfer it to another controller. 
          </div>
          <div className="text-content">
            Objection: You have the right to object at any time to data processing by us based on the safeguarding of
            legitimate interests for reasons arising from your particular situation. If you make use of your right to
            object, we will stop processing the data unless we can prove compelling reasons for further pro-cessing
            worthy of protection which outweigh your rights and interests. 
          </div>
          <div className="text-content">
            Objection to direct marketing: If we process your personal data for the purpose of direct marketing, you
            have the right to object to our processing of your data for this purpose at any time. If you exercise your
            right to object, we will stop processing your data for this purpose. 
          </div>
          <div className="text-content">
            Revocation of consent: If you have given us your consent to process your personal data, you can revoke it at
            any time with effect for the future. The legality of the processing of your data until revocation remains
            unaffected.
          </div>
          <div className="text-content">
            Right to lodge a complaint with a supervisory authority: You can also lodge a complaint with the competent
            supervisory authority if you believe that the processing of your data violates applicable law. You can
            contact the supervisory authority responsible for your place of residence or your country or the supervisory
            authority responsible for us.
          </div>
          <div className="text-content">
            Your contact with us and the exercise of your rights: Furthermore, you can contact us free of charge if you
            have questions regarding the processing of your personal data and your rights as a data subject. Please
            contact us using the information under Section 1. Please make sure that we can definitely identify you. If
            you revoke your consent, you can alternatively choose the contact method that you used when you gave your
            consent.
          </div>
        </div>
        <br></br>
        <br></br>
        <div className="text-date">Established on August 05, 2024</div>
        <div className="text-date">Last revised on August 05, 2024</div>
      </div>
    </Layout>
  );
}

export const getServerSideProps: GetServerSideProps = withServerSideProps((context: any) => context);

export default withTranslation('common')(PrivacyPolicy);
