import React from 'react';
import Footer from '@/components/Footer';

const guidelines = {
  english: {
    subtitle: '"New World of Happiness"',
    items: [
      { id: 1, text: 'Only the original person seeking marriage should fill the profile.' },
      { id: 2, text: "Fill only the phone number of the Girl/Boy's family in the profile. Do not provide the personal number of the Girl/Boy." },
      { id: 3, text: 'Nikah.org is a platform for making relationships. The responsibility of deciding the relationship lies with the Boy & Girl.' },
      { id: 4, text: 'Nikah.org will not be responsible for any dispute arising after marriage.' },
      { id: 5, text: 'Nikah.org does not encourage dowry. It is the responsibility of the family to decide any exchange.' },
      { id: 6, text: 'Place will be given on the website only if there is a genuine profile.' },
      { id: 7, text: 'Any dispute will be settled in Moradabad Court.' },
    ],
  },
  hindi: {
    subtitle: '"खुशियों का नया संसार"',
    items: [
      { id: 1, text: 'सिर्फ निकाह/विवाह करने वाले व्यक्ति ही अपनी प्रोफाइल भरें।' },
      { id: 2, text: 'प्रोफाइल में शादी करने वाले लड़की/लड़के के परिजन से ही फोन नम्बर दें। रिश्तेदार/दोस्तों का कॉन्टैक्ट नम्बर न दें।' },
      { id: 3, text: 'निकाह डॉट ओ आर जी रिश्तों का मेल कराने का एक प्लेटफॉर्म है, रिश्ते तय करना लड़की व लड़का पक्ष की जिम्मेदारी है।' },
      { id: 4, text: 'रिश्ता तय होने के उपरान्त किसी प्रकार का विवाद उत्पन्न होने पर निकाह डॉट ओ आर जी की जिम्मेदारी नहीं होगी।' },
      { id: 5, text: 'निकाह डॉट ओ आर जी दहेज को प्रोत्साहित नहीं करता। किसी भी प्रकार के लेन-देन का करना वर/वधू पक्ष की जिम्मेदारी है।' },
      { id: 6, text: 'वास्तविक प्रोफाइल होने पर ही वेबसाइट पर स्थान दिया जायेगा।' },
      { id: 7, text: 'किसी भी प्रकार के विवाद का क्षेत्राधिकार न्यायालय मुरादाबाद रहेगा।' },
    ],
  },
};

// Unified green color for English items
const blueColor = { bg: '#f0fdf4', border: '#bbf7d0', badge: '#064e3b' };

// Unified green color for Hindi items
const orangeColor = { bg: '#f0fdf4', border: '#bbf7d0', badge: '#064e3b' };

const GuidelineItem = ({ number, text, color, fontFamily }) => (
  <div style={{
    display: 'flex',
    alignItems: 'flex-start',
    gap: '12px',
    padding: '12px 14px',
    backgroundColor: color.bg,
    border: `1px solid ${color.border}`,
    borderRadius: '10px',
    marginBottom: '10px',
  }}>
    <span style={{
      minWidth: '28px',
      height: '28px',
      backgroundColor: color.badge,
      color: '#fff',
      borderRadius: '6px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontWeight: '800',
      fontSize: '13px',
      flexShrink: 0,
      marginTop: '1px',
      boxShadow: `0 2px 6px ${color.badge}55`,
    }}>
      {number}
    </span>
    <p style={{ margin: 0, fontSize: '13.5px', lineHeight: '1.65', color: '#1e293b', fontFamily: fontFamily || 'inherit' }}>
      {text}
    </p>
  </div>
);

const Guidelines = () => {
  return (
    <div style={{ minHeight: '100vh', backgroundColor: '#f1f5f9' }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Noto+Sans+Devanagari:wght@400;600;700&family=Plus+Jakarta+Sans:wght@400;600;700;800&display=swap');
        * { box-sizing: border-box; }
      `}</style>

      {/* Header */}
      <div style={{
        background: 'linear-gradient(110deg, #064e3b 0%, #064e3b 55%, #064e3b 100%)',
        padding: '22px 24px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '16px',
        position: 'relative',
        overflow: 'hidden',
      }}>
        <div style={{ position: 'absolute', top: '-30px', right: '8%', width: '130px', height: '130px', borderRadius: '50%', background: 'rgba(255,255,255,0.06)' }} />
        <div style={{ position: 'absolute', bottom: '-50px', left: '4%', width: '110px', height: '110px', borderRadius: '50%', background: 'rgba(255,255,255,0.05)' }} />
        <img src="/logo.jpg" alt="Nikah.org" style={{ height: '50px', width: 'auto', objectFit: 'contain', borderRadius: '6px', background: '#fff', padding: '3px', position: 'relative', zIndex: 1 }} />
        <div style={{ borderLeft: '1px solid rgba(255,255,255,0.25)', paddingLeft: '16px', position: 'relative', zIndex: 1 }}>
          <h1 style={{ margin: 0, fontSize: '21px', fontWeight: '800', color: '#fff', fontFamily: "'Plus Jakarta Sans', sans-serif", letterSpacing: '-0.3px' }}>
            Platform Guidelines
          </h1>
          <p style={{ margin: 0, fontSize: '12.5px', color: 'rgba(255,255,255,0.65)', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
            Please read carefully before registering
          </p>
        </div>
      </div>

      {/* Content */}
      <div style={{ maxWidth: '1080px', margin: '0 auto', padding: '28px 20px' }}>
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(440px, 1fr))',
          gap: '20px',
          alignItems: 'start',
        }}>
          {/* English Card */}
          <div style={{ backgroundColor: '#fff', borderRadius: '14px', border: '1px solid #e2e8f0', overflow: 'hidden', boxShadow: '0 4px 20px rgba(6,78,59,0.15)' }}>
            <div style={{ background: 'linear-gradient(110deg, #064e3b, #065f46)', padding: '14px 18px', display: 'flex', alignItems: 'center', gap: '12px' }}>
              <img src="/logo.jpg" alt="" style={{ height: '32px', width: 'auto', objectFit: 'contain', borderRadius: '4px', background: '#fff', padding: '2px' }} />
              <div>
                <div style={{ fontWeight: '700', fontSize: '15px', color: '#fff', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>English Guidelines</div>
                <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.75)' }}>"New World of Happiness"</div>
              </div>
            </div>
            <div style={{ padding: '16px' }}>
              {guidelines.english.items.map((item) => (
                <GuidelineItem
                  key={item.id}
                  number={item.id}
                  text={item.text}
                  color={blueColor}
                  fontFamily="'Plus Jakarta Sans', sans-serif"
                />
              ))}
            </div>
          </div>

          {/* Hindi Card */}
          <div style={{ backgroundColor: '#fff', borderRadius: '14px', border: '1px solid #e2e8f0', overflow: 'hidden', boxShadow: '0 4px 20px rgba(6,78,59,0.15)' }}>
            <div style={{ background: 'linear-gradient(110deg, #064e3b, #065f46)', padding: '14px 18px', display: 'flex', alignItems: 'center', gap: '12px' }}>
              <img src="/logo.jpg" alt="" style={{ height: '32px', width: 'auto', objectFit: 'contain', borderRadius: '4px', background: '#fff', padding: '2px' }} />
              <div>
                <div style={{ fontWeight: '700', fontSize: '15px', color: '#fff', fontFamily: "'Noto Sans Devanagari', sans-serif" }}>हिंदी दिशा-निर्देश</div>
                <div style={{ fontSize: '12px', color: 'rgba(255,255,255,0.8)', fontFamily: "'Noto Sans Devanagari', sans-serif" }}>"खुशियों का नया संसार"</div>
              </div>
            </div>
            <div style={{ padding: '16px' }}>
              {guidelines.hindi.items.map((item) => (
                <GuidelineItem
                  key={item.id}
                  number={item.id}
                  text={item.text}
                  color={orangeColor}
                  fontFamily="'Noto Sans Devanagari', 'Mangal', sans-serif"
                />
              ))}
            </div>
          </div>
        </div>

        {/* Consent Note */}
        <div style={{
          marginTop: '20px',
          background: 'linear-gradient(110deg, #1e3a5f, #4f46e5)',
          borderRadius: '12px',
          padding: '18px 22px',
          display: 'flex',
          alignItems: 'center',
          gap: '16px',
        }}>
          <div style={{ fontSize: '26px', flexShrink: 0 }}>✅</div>
          <div>
            <p style={{ margin: '0 0 4px', fontSize: '13.5px', fontWeight: '700', color: '#fff', fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
              By registering on Nikah.org, you agree to abide by all the above guidelines.
            </p>
            <p style={{ margin: 0, fontSize: '13px', color: 'rgba(255,255,255,0.72)', fontFamily: "'Noto Sans Devanagari', sans-serif" }}>
              निकाह.ओ आर जी पर रजिस्ट्रेशन करके आप उपरोक्त सभी दिशा-निर्देशों का पालन करने के लिए सहमत हैं।
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Guidelines;