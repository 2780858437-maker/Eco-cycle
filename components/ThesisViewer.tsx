
import React from 'react';

const ThesisViewer: React.FC = () => {
  return (
    <div className="max-w-4xl mx-auto bg-white p-8 md:p-16 rounded-3xl shadow-xl border border-slate-200 space-y-12 text-slate-800 leading-relaxed font-serif">
      <div className="text-center space-y-4 border-b border-slate-100 pb-12">
        <h2 className="text-sm uppercase tracking-widest text-emerald-600 font-sans font-bold">毕业论文选章节预览</h2>
        <h3 className="text-4xl font-bold font-sans">第四章：EcoCycle Connect 界面与交互设计</h3>
      </div>

      <section className="space-y-6">
        <h4 className="text-2xl font-bold font-sans text-emerald-800">4.1 设计理念与核心原则</h4>
        <p>
          界面与交互设计是数字化废弃物交易平台实现设计赋能的关键环节。本系统旨在将复杂的资源回收逻辑转化为直观、高效且用户友好的数字化体验。
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 my-8 font-sans">
          <div className="bg-slate-50 p-6 rounded-2xl border-l-4 border-emerald-500">
            <h5 className="font-bold mb-2">简洁性 (Simplicity)</h5>
            <p className="text-sm text-slate-600">采用极简主义视觉语言，通过卡片式布局和留白设计，降低用户的认知负荷，聚焦核心交易功能。</p>
          </div>
          <div className="bg-slate-50 p-6 rounded-2xl border-l-4 border-blue-500">
            <h5 className="font-bold mb-2">一致性 (Consistency)</h5>
            <p className="text-sm text-slate-600">基于统一的颜色体系（Emerald-Slate）和组件库，确保在“扫描-识别-上架-结算”全流程中的操作感一致。</p>
          </div>
          <div className="bg-slate-50 p-6 rounded-2xl border-l-4 border-teal-500">
            <h5 className="font-bold mb-2">反馈性 (Feedback)</h5>
            <p className="text-sm text-slate-600">引入实时动效与模态反馈，如AI扫描时的光栅动画，即时确立用户操作的确认感。</p>
          </div>
          <div className="bg-slate-50 p-6 rounded-2xl border-l-4 border-amber-500">
            <h5 className="font-bold mb-2">情感化 (Emotional Design)</h5>
            <p className="text-sm text-slate-600">将环保价值量化（碳减排数据），通过视觉化的勋章和绿色能量激励，提升用户的社会责任感与参与感。</p>
          </div>
        </div>
      </section>

      <section className="space-y-6">
        <h4 className="text-2xl font-bold font-sans text-emerald-800">4.2 核心交互流程设计分析</h4>
        <p>
          本平台重点优化了“从废弃物到资源”的转换链路。以下通过智能识别模块的交互流程进行图例分析：
        </p>
        
        <div className="bg-slate-100 rounded-3xl p-8 my-8 text-center space-y-4">
          <div className="flex justify-center space-x-4">
            <div className="w-32 h-48 bg-emerald-100 border-2 border-emerald-300 rounded-xl flex items-center justify-center">
              <span className="text-xs font-bold text-emerald-800">1. 启动相机</span>
            </div>
            <div className="w-8 flex items-center justify-center">
              <i className="fas fa-chevron-right text-slate-300"></i>
            </div>
            <div className="w-32 h-48 bg-emerald-200 border-2 border-emerald-400 rounded-xl flex items-center justify-center">
              <span className="text-xs font-bold text-emerald-800">2. AI 多模态识别</span>
            </div>
            <div className="w-8 flex items-center justify-center">
              <i className="fas fa-chevron-right text-slate-300"></i>
            </div>
            <div className="w-32 h-48 bg-emerald-500 border-2 border-emerald-600 rounded-xl flex items-center justify-center">
              <span className="text-xs font-bold text-white">3. 生成回收方案</span>
            </div>
          </div>
          <p className="text-sm font-bold text-slate-500 font-sans">图 4.1：智能识别模块的多模态交互时序图</p>
        </div>

        <div className="space-y-4">
          <h5 className="font-bold text-lg font-sans">4.2.1 任务赋能：AI 驱动的低门槛分类</h5>
          <p>
            针对普通用户对“垃圾分类标准”的认知痛点，交互设计通过“即拍即识”实现任务简化。Gemini 3 Flash 模型的毫秒级响应配合前端的“扫描线”视觉反馈，构成了完整的认知闭环，极大地降低了用户参与资源循环的心理门槛。
          </p>
        </div>
      </section>

      <section className="space-y-6">
        <h4 className="text-2xl font-bold font-sans text-emerald-800">4.3 视觉传达与用户信任构建</h4>
        <p>
          色彩选择上，以“生态绿”为主色调，象征自然与再生；以“深灰”为文字主色，确保内容的高可读性。在交易流程中，系统采用透明化的数据展示（如图 4.2 所示的碳减排数据看板），通过确切的科学计量增强平台交易的严肃性与信任度。
        </p>
        <div className="p-6 border border-slate-100 rounded-2xl bg-emerald-50 italic">
          “交互设计不仅是按钮的排列，更是价值观的传递。EcoCycle 通过每一个顺滑的转场和每一次精准的反馈，向用户传递出‘循环即价值’的核心品牌观念。”
        </div>
      </section>

      <div className="pt-12 border-t border-slate-100 flex justify-between items-center text-xs text-slate-400 font-sans">
        <span>© 2024 毕业论文研究成果</span>
        <span>EcoCycle Connect 系统开发组</span>
      </div>
    </div>
  );
};

export default ThesisViewer;
