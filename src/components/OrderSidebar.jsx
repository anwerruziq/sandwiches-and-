import React, { useEffect, useState } from 'react';

const OrderSidebar = ({ open, onClose }) => {
  const [show, setShow] = useState(open);

  useEffect(() => {
    setShow(open);
  }, [open]);

  useEffect(() => {
    const handler = () => setShow(true);
    window.addEventListener('openOrderSidebar', handler);
    return () => window.removeEventListener('openOrderSidebar', handler);
  }, []);

  return (
    <>
      {show && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div
            className="absolute inset-0 bg-black bg-opacity-40 backdrop-blur-md transition-opacity duration-300"
            onClick={() => { setShow(false); if(onClose) onClose(); }}
          />
          <div className="relative z-10">
            <div className="flex flex-col items-center justify-center">
              <div className="overflow-hidden">
                <div className="animate-fadeInScale">
                  <div
                    className="w-[350px] md:w-[400px] bg-gradient-to-br from-orange-500/70 via-gray-900/70 to-black/70 rounded-2xl shadow-2xl p-8 backdrop-blur-lg"
                    style={{ opacity: 0.7 }}
                  >
                    <button className="absolute top-4 right-4 text-gray-200 text-2xl font-bold" style={{border: 'none', outline: 'none', background: 'none'}} onClick={() => { setShow(false); if(onClose) onClose(); }}>×</button>
                    <h2 className="text-2xl font-bold mb-6 text-white text-center">خيارات الطلب</h2>
                    <form className="flex flex-col gap-4">
                      <label className="text-white">
                        اختر الوجبة:
                        <select className="w-full p-2 border rounded bg-gray-800 text-white">
                          <option>برجر جبن</option>
                          <option>تاكو مطشط</option>
                          <option>صحن مناقيش</option>
                          <option>دجاج مشوي</option>
                        </select>
                      </label>
                      <label className="text-white">
                        الكمية:
                        <input type="number" min="1" defaultValue="1" className="w-full p-2 border rounded bg-gray-800 text-white" />
                      </label>
                      <label className="text-white">
                        ملاحظات إضافية:
                        <textarea className="w-full p-2 border rounded bg-gray-800 text-white" rows="3" />
                      </label>
                      <button type="submit" className="bg-orange-500 text-white py-2 rounded-lg hover:bg-orange-600 font-bold">تأكيد الطلب</button>
                    </form>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
      <style>{`
        @keyframes fadeInScale {
          0% { opacity: 0; transform: scale(0.7); }
          100% { opacity: 1; transform: scale(1); }
        }
        .animate-fadeInScale {
          animation: fadeInScale 0.5s cubic-bezier(0.22, 1, 0.36, 1);
        }
      `}</style>
    </>
  );
};

export default OrderSidebar;
