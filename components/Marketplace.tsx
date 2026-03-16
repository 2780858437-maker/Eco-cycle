
import React, { useState } from 'react';
import { WasteItem } from '../types';

const mockItems: WasteItem[] = [
  { id: '1', name: '废弃实木托盘', category: 'Recyclable', price: 15.0, carbonReduced: 4.5, imageUrl: 'https://picsum.photos/seed/wood/400/300', status: 'available' },
  { id: '2', name: '废旧笔记本电脑', category: 'Recyclable', price: 200.0, carbonReduced: 12.0, imageUrl: 'https://picsum.photos/seed/tech/400/300', status: 'available' },
  { id: '3', name: '实验室废旧玻璃器皿', category: 'Recyclable', price: 45.0, carbonReduced: 2.1, imageUrl: 'https://picsum.photos/seed/glass/400/300', status: 'available' },
  { id: '4', name: '铝制饮料罐 (50kg)', category: 'Recyclable', price: 350.0, carbonReduced: 85.0, imageUrl: 'https://picsum.photos/seed/can/400/300', status: 'available' },
];

const Marketplace: React.FC = () => {
  const [filter, setFilter] = useState('all');

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2">
          <h2 className="text-3xl font-bold text-slate-800">资源循环市场</h2>
          <p className="text-slate-500">连接企业与个人的闲置废弃物，创造循环价值</p>
        </div>
        <div className="flex bg-white p-1 rounded-xl shadow-sm border border-slate-100">
          {['全部', '可回收', '大宗交易', '免费赠送'].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                (f === '全部' && filter === 'all') || filter === f 
                  ? 'bg-emerald-600 text-white shadow-md' 
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {mockItems.map((item) => (
          <div key={item.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow border border-slate-100 group">
            <div className="relative aspect-[4/3] overflow-hidden">
              <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
              <div className="absolute top-3 left-3 bg-white/90 backdrop-blur-md px-2 py-1 rounded-lg text-[10px] font-bold text-emerald-600 uppercase">
                {item.category}
              </div>
            </div>
            <div className="p-5 space-y-3">
              <h3 className="font-bold text-slate-800 line-clamp-1">{item.name}</h3>
              <div className="flex items-center justify-between">
                <span className="text-xl font-bold text-emerald-600">¥{item.price?.toFixed(2)}</span>
                <div className="flex items-center space-x-1 text-xs text-blue-600 font-medium bg-blue-50 px-2 py-1 rounded-md">
                  <i className="fas fa-leaf"></i>
                  <span>-{item.carbonReduced}kg</span>
                </div>
              </div>
              <button className="w-full py-2.5 bg-slate-900 text-white rounded-xl font-medium text-sm hover:bg-emerald-600 transition-colors">
                立即联系
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Marketplace;
