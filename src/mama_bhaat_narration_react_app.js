import React from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

// Mobile-optimized animated scrolling website for Mama Bhaat narration
// Smooth vertical scroll with parallax and fade-in scenes
// Designed for wedding storytelling

export default function MamaBhaatMobileStory() {
  const { scrollYProgress } = useScroll();

  const y1 = useTransform(scrollYProgress, [0, 1], ['0%', '-30%']);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.8]);

  const fadeVariant = {
    hidden: { opacity: 0, y: 40 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: 'easeOut' } },
  };

  return (
    <div className="bg-gradient-to-b from-amber-50 via-white to-rose-50 text-gray-800 font-sans overflow-x-hidden">
      <section className="sticky top-0 h-screen flex flex-col justify-center items-center text-center p-6">
        <motion.div style={{ y: y1, opacity }}>
          <h1 className="text-3xl font-extrabold mb-2">गौरांग संघ रिया</h1>
          <p className="text-base text-gray-600">योगेश चंद्र अग्रवाल और रुचि अग्रवाल की ओर से सप्रेम भेंट</p>
          <motion.div className="mt-6" animate={{ y: [0, -10, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
            <img src='/images/5.png' alt="Custom illustration" width={'100%'} />
          </motion.div>
        </motion.div>
      </section>

      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeVariant}
        className="min-h-screen flex flex-col justify-center px-6"
      >
          <h1 className="text-3xl font-extrabold mb-2">मामा भात</h1>
          <p className="text-base text-gray-600">एक परम्परा, एक आशीर्वाद</p>
          <motion.div className="mt-6" animate={{ y: [0, -2, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
            <img src='/images/6.png' alt="Custom illustration" width={'100%'} style={{margin: "15px 0"}}/>
          </motion.div>
          <p className="text-base text-gray-600">हर शादी... सिर्फ़ दो दिलों का नहीं, बल्कि दो परिवारों, दो संस्कृतियों, और दो परम्पराओं का मिलन होती है। इन्हीं परम्पराओं में से एक है — "मामा भात" की रस्म।</p>
          <br/>
          <p className="text-base text-gray-600"> <b>क्या आप हमारी संस्कृति में मामा भात की परम्परा के महत्व को समझते हैं?</b></p>
      </motion.section>

      {/* <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeVariant}
        className="min-h-screen flex flex-col justify-center px-6"
      >
        <h2 className="text-2xl font-bold mb-4">हर शादी — सिर्फ़ दो दिलों का नहीं</h2>
        <p className="text-base leading-relaxed">
          हर शादी... सिर्फ़ दो दिलों का नहीं, बल्कि दो परिवारों, दो संस्कृतियों, और दो परम्पराओं का मिलन होती है। इन्हीं परम्पराओं में से एक है — "मामा भात" की रस्म।
        </p>
      </motion.section> */}

      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeVariant}
        className="min-h-screen flex flex-col justify-center px-6 bg-white/80 backdrop-blur-sm"
      >
        <h2 className="text-xl font-semibold mb-3">मामा — बहन के रक्षक</h2>
        <motion.div animate={{ y: [0, -2, 0] }} transition={{ repeat: Infinity, duration: 3 }} className="self-center">
          <img src='/images/7.jpg' alt="Custom illustration" width={'100%'} style={{margin: "15px 0"}}/>
        </motion.div>
        <p className="leading-relaxed mb-4">
          हिन्दू रीति-रिवाजों के अनुसार, मामा — यानि माँ का भाई — अपनी बहन और उसके बच्चों का रक्षक माना जाता है। जब बेटा विवाह करता है, तो मामा अपनी बहन से किया हुआ वादा निभाता है। यह रस्म भाई द्वारा अपनी बहन के प्रति निस्वार्थ प्रेम और जिम्मेदारी का सबसे बड़ा और प्रत्यक्ष प्रमाण है।
        </p>
      </motion.section>

      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeVariant}
        className="min-h-screen flex flex-col justify-center px-6"
      >
        <h2 className="text-xl font-semibold mb-3">संत नरसी मेहता की कथा</h2>
        <p className="leading-relaxed mb-4">
          कुछ लोकप्रिय मान्यताओं और लोककथाओं के अनुसार, भात की यह परंपरा भक्त नरसी मेहता की प्रसिद्ध कथा से भी जुड़ी हुई है। कथा के अनुसार, जब नरसी मेहता अत्यंत गरीब थे और अपनी भांजी के विवाह में सहायता करने में असमर्थ थे, तब स्वयं भगवान कृष्ण ने एक मामा का रूप धारण कर उनकी भांजी के विवाह में “भात” भरा था। यह कहानी भाई के कर्तव्य और ईश्वर के चमत्कारी आशीर्वाद को दर्शाती है, जो इस रस्म को और भी पवित्र एवं दैवीय बनाता है।
        </p>
        <motion.div animate={{ scale: [1, 1.02, 1] }} transition={{ repeat: Infinity, duration: 2.5 }} className="self-center">
          <img src='/images/4.png' alt="Custom illustration" width={'100%'} style={{margin: "15px 0"}}/>
        </motion.div>
      </motion.section>

      <motion.section
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        variants={fadeVariant}
        className="min-h-screen flex flex-col justify-center px-6 bg-gradient-to-b from-rose-50 to-amber-50"
      >
        <h2 className="text-xl font-semibold mb-3">आध्यात्मिक संदेश</h2>
        <p className="leading-relaxed">
          मामा भात सिर्फ़ परम्परा नहीं — यह उस दिव्य प्रेम और विश्वास की प्रतीक है जिसके माध्यम से परिवार एक-दूसरे का सहारा बनता है। यह रस्म हमें याद दिलाती है कि जब बेटा अपने नए जीवन की शुरुआत करता है, तो वह मायके का स्नेह, आशीर्वाद और मामा का वचन साथ लेकर चलता है।
        </p>
          <img src='/images/8.jpg' alt="Custom illustration" width={'100%'} style={{margin: "15px 0"}}/>

        <p className="mt-4 text-center text-sm font-semibold">यही है — मामा भात का असली अर्थ: परिवार, प्रेम और परम्परा का संगम।</p>
      </motion.section>
    </div>
  );
}
