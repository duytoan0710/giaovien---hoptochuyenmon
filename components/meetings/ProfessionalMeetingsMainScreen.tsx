import React, { useState } from 'react';
import { meetingsData, type Meeting } from '../../data/meetingsData';
import { ArrowLeftIcon } from '../Icons';

interface ProfessionalMeetingsMainScreenProps {
  onBack: () => void;
  onMeetingSelect: (meeting: Meeting) => void;
}

const MeetingCard: React.FC<{ meeting: Meeting; onSelect: () => void }> = ({ meeting, onSelect }) => {
    const isUpcoming = meeting.status === 'upcoming';
    return (
        <div onClick={onSelect} className="bg-white p-4 rounded-xl shadow-sm border border-slate-200/80 cursor-pointer hover:shadow-md hover:border-slate-300 transition-all">
            <div className="flex justify-between items-start">
                <h3 className="font-bold text-slate-800 pr-4">{meeting.title}</h3>
                <span className={`flex-shrink-0 px-2.5 py-1 text-xs font-semibold rounded-full ${isUpcoming ? 'bg-blue-100 text-blue-800' : 'bg-slate-100 text-slate-600'}`}>
                    {isUpcoming ? 'Sắp diễn ra' : 'Đã diễn ra'}
                </span>
            </div>
            <div className="mt-2 text-xs text-slate-500 space-y-1">
                <p><strong>Ngày:</strong> {meeting.date}</p>
                <p><strong>Thời gian:</strong> {meeting.time}</p>
            </div>
        </div>
    );
};

const ProfessionalMeetingsMainScreen: React.FC<ProfessionalMeetingsMainScreenProps> = ({ onBack, onMeetingSelect }) => {
  const [activeTab, setActiveTab] = useState<'lesson_study' | 'regular'>('lesson_study');

  const lessonStudyMeetings = meetingsData.filter(m => m.type === 'lesson_study');
  const regularMeetings = meetingsData.filter(m => m.type === 'regular');

  return (
    <div className="w-full h-full flex flex-col bg-slate-50">
        <header className="sticky top-0 z-10 p-4 grid grid-cols-3 items-center bg-white/80 backdrop-blur-lg border-b border-slate-200">
            <div className="justify-self-start">
                <button onClick={onBack} className="text-slate-600 hover:text-slate-900 p-1 rounded-full">
                    <ArrowLeftIcon className="h-5 w-5" />
                    <span className="sr-only">Quay lại</span>
                </button>
            </div>
            <h1 className="text-lg font-bold text-slate-800 text-center justify-self-center whitespace-nowrap">Họp chuyên môn</h1>
            <div className="justify-self-end"></div>
        </header>

        <main className="flex-grow flex flex-col">
            <div className="border-b border-slate-200">
                <div className="grid grid-cols-2 text-center text-sm font-semibold text-slate-500">
                    <button 
                        onClick={() => setActiveTab('lesson_study')}
                        className={`py-3 transition-colors ${activeTab === 'lesson_study' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'hover:bg-slate-100'}`}
                    >
                        Nghiên cứu bài học
                    </button>
                    <button 
                        onClick={() => setActiveTab('regular')}
                        className={`py-3 transition-colors ${activeTab === 'regular' ? 'text-indigo-600 border-b-2 border-indigo-600' : 'hover:bg-slate-100'}`}
                    >
                        Họp tổ định kỳ
                    </button>
                </div>
            </div>
            <div className="flex-grow p-4 space-y-4">
                {activeTab === 'lesson_study' && (
                    lessonStudyMeetings.length > 0 ? (
                        lessonStudyMeetings.map(m => <MeetingCard key={m.id} meeting={m} onSelect={() => onMeetingSelect(m)} />)
                    ) : (
                        <p className="text-center text-slate-500 pt-8">Không có lịch sinh hoạt chuyên môn nào.</p>
                    )
                )}
                {activeTab === 'regular' && (
                     regularMeetings.length > 0 ? (
                        regularMeetings.map(m => <MeetingCard key={m.id} meeting={m} onSelect={() => onMeetingSelect(m)} />)
                    ) : (
                        <p className="text-center text-slate-500 pt-8">Không có lịch họp tổ định kỳ nào.</p>
                    )
                )}
            </div>
        </main>
    </div>
  );
};

export default ProfessionalMeetingsMainScreen;