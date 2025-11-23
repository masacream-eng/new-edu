import React, { useState } from 'react';
import { StudentProfile, SearchStatus, RecommendationResponse } from '../types';
import { getRecommendations } from '../services/geminiService';
import { UserIcon, CapIcon, MapPinIcon, AwardIcon, BuildingIcon, FlagIcon, BriefcaseIcon, CalendarIcon, CommandIcon, ExternalLinkIcon } from './Icons';

const RecommendationSection: React.FC = () => {
  const [profile, setProfile] = useState<StudentProfile>({
    intendedRegion: '',
    currentSchool: '',
    highestDegree: '',
    gpa: '',
    nationality: '',
    workExperience: '',
    age: '',
    interests: ''
  });

  const [status, setStatus] = useState<SearchStatus>(SearchStatus.IDLE);
  const [results, setResults] = useState<RecommendationResponse | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus(SearchStatus.LOADING);
    setError(null);
    
    try {
      const data = await getRecommendations(profile);
      setResults(data);
      setStatus(SearchStatus.SUCCESS);
    } catch (err) {
      setError(err instanceof Error ? err.message : "推薦生成失敗");
      setStatus(SearchStatus.ERROR);
    }
  };

  const handleChange = (field: keyof StudentProfile, value: string) => {
    setProfile(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="w-full max-w-6xl mx-auto animate-fade-in">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Left Column: Form */}
        <div className="lg:col-span-4">
            <div className="bg-white rounded-[24px] p-8 shadow-sm border border-gray-100 sticky top-8">
                <div className="mb-8">
                    <h2 className="text-2xl font-semibold text-[#1d1d1f]">
                        建立個人檔案
                    </h2>
                    <p className="text-[#86868b] text-sm mt-2 leading-relaxed">
                        填寫您的背景資訊，系統將為您匹配全球最適合的升學機會。所有欄位皆為選填。
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="space-y-4">
                        <div>
                           <label className="block text-xs font-bold text-[#86868b] uppercase mb-2 tracking-wider">目標</label>
                           <div className="relative">
                              <MapPinIcon className="absolute left-3 top-3.5 h-4 w-4 text-gray-400" />
                              <input type="text" className="w-full pl-10 pr-4 py-3 rounded-xl bg-gray-50 border border-transparent focus:bg-white focus:border-[#0071e3] outline-none transition-all text-sm" 
                                value={profile.intendedRegion} onChange={e => handleChange('intendedRegion', e.target.value)} placeholder="意向國家或學校" />
                           </div>
                        </div>

                        <div>
                           <label className="block text-xs font-bold text-[#86868b] uppercase mb-2 tracking-wider">學術背景</label>
                           <input type="text" className="w-full px-4 py-3 mb-3 rounded-xl bg-gray-50 border border-transparent focus:bg-white focus:border-[#0071e3] outline-none transition-all text-sm" 
                                value={profile.highestDegree} onChange={e => handleChange('highestDegree', e.target.value)} placeholder="最高學歷 & 專業" />
                           <div className="grid grid-cols-2 gap-3">
                             <input type="text" className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-transparent focus:bg-white focus:border-[#0071e3] outline-none transition-all text-sm" 
                                value={profile.currentSchool} onChange={e => handleChange('currentSchool', e.target.value)} placeholder="畢業院校" />
                             <input type="text" className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-transparent focus:bg-white focus:border-[#0071e3] outline-none transition-all text-sm" 
                                value={profile.gpa} onChange={e => handleChange('gpa', e.target.value)} placeholder="GPA/成績" />
                           </div>
                        </div>

                        <div>
                            <label className="block text-xs font-bold text-[#86868b] uppercase mb-2 tracking-wider">個人資訊</label>
                            <div className="grid grid-cols-2 gap-3 mb-3">
                                <input type="text" className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-transparent focus:bg-white focus:border-[#0071e3] outline-none transition-all text-sm" 
                                    value={profile.nationality} onChange={e => handleChange('nationality', e.target.value)} placeholder="國籍" />
                                <input type="text" className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-transparent focus:bg-white focus:border-[#0071e3] outline-none transition-all text-sm" 
                                    value={profile.age} onChange={e => handleChange('age', e.target.value)} placeholder="年齡" />
                            </div>
                            <input type="text" className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-transparent focus:bg-white focus:border-[#0071e3] outline-none transition-all text-sm" 
                                value={profile.workExperience} onChange={e => handleChange('workExperience', e.target.value)} placeholder="工作經歷" />
                        </div>
                        
                        <div>
                            <label className="block text-xs font-bold text-[#86868b] uppercase mb-2 tracking-wider">備註</label>
                             <textarea className="w-full px-4 py-3 rounded-xl bg-gray-50 border border-transparent focus:bg-white focus:border-[#0071e3] outline-none transition-all text-sm resize-none h-20" 
                                value={profile.interests} onChange={e => handleChange('interests', e.target.value)} placeholder="興趣或特殊要求..." />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={status === SearchStatus.LOADING}
                        className="w-full bg-[#1d1d1f] hover:bg-[#333] text-white font-medium py-3.5 px-4 rounded-full shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                    >
                        {status === SearchStatus.LOADING ? (
                            <span>分析數據中...</span>
                        ) : (
                            <>
                                <CommandIcon size={16} />
                                智能匹配
                            </>
                        )}
                    </button>
                </form>
            </div>
        </div>

        {/* Right Column: Results */}
        <div className="lg:col-span-8">
            {status === SearchStatus.IDLE && (
                <div className="h-full flex flex-col items-center justify-center text-center p-12 rounded-[32px] border-2 border-dashed border-gray-200 text-[#86868b]">
                    <CommandIcon className="h-12 w-12 mb-4 text-gray-300" />
                    <h3 className="text-lg font-medium text-[#1d1d1f] mb-2">準備就緒</h3>
                    <p className="max-w-xs">在左側完善您的個人檔案，系統將為您生成專屬升學報告。</p>
                </div>
            )}

            {status === SearchStatus.ERROR && (
                 <div className="bg-red-50 text-red-600 p-6 rounded-2xl border border-red-100 text-center">
                    {error}
                </div>
            )}

            {status === SearchStatus.SUCCESS && results && (
                <div className="space-y-8 animate-fade-in pb-20">
                    
                    {/* Advice Card */}
                    <div className="bg-gradient-to-br from-[#1d1d1f] to-[#434344] rounded-[32px] p-8 md:p-10 text-white shadow-xl relative overflow-hidden">
                        <div className="relative z-10">
                            <h3 className="text-lg font-semibold opacity-70 mb-3 uppercase tracking-wider">升學顧問建議</h3>
                            <p className="text-xl md:text-2xl font-medium leading-relaxed">{results.advice}</p>
                        </div>
                    </div>

                    <div className="flex items-center justify-between pt-4">
                        <h3 className="text-2xl font-semibold text-[#1d1d1f]">推薦院校</h3>
                    </div>

                    {/* List of Universities */}
                    <div className="grid gap-6">
                        {results.recommendations.map((uni, idx) => (
                            <div key={idx} className="bg-white rounded-[24px] p-6 md:p-8 shadow-sm hover:shadow-lg border border-gray-100 transition-all group">
                                <div className="flex flex-col md:flex-row gap-6">
                                    
                                    {/* Left: Logo/Icon Placeholder */}
                                    <div className="shrink-0">
                                        <div className="w-16 h-16 rounded-2xl bg-gray-50 flex items-center justify-center text-gray-400 border border-gray-100">
                                            <BuildingIcon size={32} />
                                        </div>
                                    </div>

                                    {/* Center: Content */}
                                    <div className="grow">
                                        <div className="flex flex-wrap items-center gap-2 mb-2">
                                            <h3 className="text-2xl font-bold text-[#1d1d1f] group-hover:text-[#0071e3] transition-colors">
                                                {uni.universityName}
                                            </h3>
                                            <span className="bg-[#F5F5F7] text-[#1d1d1f] text-xs font-bold px-2 py-1 rounded-md">QS {uni.qsRanking}</span>
                                            <span className={`text-xs font-bold px-2 py-1 rounded-md
                                                ${uni.admissionProbability === 'High' ? 'bg-green-100 text-green-700' : 
                                                  uni.admissionProbability === 'Medium' ? 'bg-yellow-100 text-yellow-700' : 
                                                  'bg-red-100 text-red-700'}`}>
                                                錄取率: {uni.admissionProbability}
                                            </span>
                                        </div>
                                        
                                        <div className="flex flex-wrap items-center gap-4 text-sm text-[#86868b] mb-4">
                                            <span className="flex items-center gap-1">
                                                <MapPinIcon size={14} /> {uni.location}
                                            </span>
                                            <span className="flex items-center gap-1 text-[#0071e3] font-medium">
                                                <CapIcon size={14} /> {uni.recommendedMajor}
                                            </span>
                                        </div>

                                        <p className="text-[#424245] leading-relaxed mb-4">
                                            {uni.matchReasoning}
                                        </p>

                                        {uni.websiteUrl ? (
                                            <a href={uni.websiteUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-[#0071e3] text-sm font-semibold hover:underline">
                                                訪問官方網站 <ExternalLinkIcon size={14} />
                                            </a>
                                        ) : (
                                            <span className="text-gray-300 text-sm">鏈接暫不可用</span>
                                        )}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
      </div>
    </div>
  );
};

export default RecommendationSection;