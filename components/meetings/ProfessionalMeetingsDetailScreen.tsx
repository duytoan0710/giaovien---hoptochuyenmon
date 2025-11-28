import React from 'react';
import { type Meeting } from '../../data/meetingsData';
import { ArrowLeftIcon, PaperClipIcon } from '../Icons';

interface ProfessionalMeetingsDetailScreenProps {
  onBack: () => void;
  meeting: Meeting;
}

const DetailSection: React.FC<{ title: string; children: React.ReactNode }> = ({ title, children }) => (
    <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200/80">
        <h3 className="text-sm font-bold uppercase text-indigo-500 tracking-wider mb-3">{title}</h3>
        {children}
    </div>
);

const ProfessionalMeetingsDetailScreen: React.FC<ProfessionalMeetingsDetailScreenProps> = ({ onBack, meeting }) => {
  return (
    <div className="w-full h-full flex flex-col bg-slate-50">
        <header className="sticky top-0 z-10 p-4 grid grid-cols-3 items-center bg-white/80 backdrop-blur-lg border-b border-slate-200">
            <div className="justify-self-start">
                <button onClick={onBack} className="text-slate-600 hover:text-slate-900 p-1 rounded-full">
                    <ArrowLeftIcon className="h-5 w-5" />
                    <span className="sr-only">Quay lại</span>
                </button>
            </div>
            <div className="text-center justify-self-center">
                <h1 className="text-lg font-bold text-slate-800 truncate">Chi tiết cuộc họp</h1>
                <p className="text-xs text-slate-500">{meeting.date}</p>
            </div>
            <div className="justify-self-end"></div>
        </header>

        <main className="flex-grow p-4 space-y-4">
            <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-200/80">
                <h2 className="text-xl font-bold text-slate-800 mb-3">{meeting.title}</h2>
                <div className="text-sm text-slate-600 space-y-1">
                    <p><strong>Thời gian:</strong> {meeting.time}</p>
                    <p><strong>Địa điểm:</strong> {meeting.location}</p>
                    <p><strong>Thành phần:</strong> {meeting.participants.join(', ')}</p>
                </div>
            </div>

            <DetailSection title="Nội dung chương trình">
                <ul className="space-y-3 text-sm">
                    {meeting.agenda.map((item, index) => (
                        <li key={index}>
                            <p className="font-semibold text-slate-800">{item.title}</p>
                            {item.details && <p className="text-slate-600 pl-2 text-xs">{item.details}</p>}
                        </li>
                    ))}
                </ul>
            </DetailSection>

            {meeting.attachments.length > 0 && (
                <DetailSection title="Tài liệu đính kèm">
                    <ul className="space-y-2">
                        {meeting.attachments.map((file, index) => (
                            <li key={index}>
                                <a href={file.url} className="flex items-center space-x-2 text-sm text-blue-600 hover:underline p-2 rounded-lg hover:bg-blue-50 transition-colors">
                                    <PaperClipIcon className="h-4 w-4 flex-shrink-0" />
                                    <span>{file.name}</span>
                                </a>
                            </li>
                        ))}
                    </ul>
                </DetailSection>
            )}
        </main>

        <footer className="sticky bottom-0 z-10 p-4 bg-white/80 backdrop-blur-lg border-t border-slate-200">
            {meeting.status === 'upcoming' ? (
                <button className="w-full p-3 font-semibold text-white bg-indigo-600 rounded-lg hover:bg-indigo-700 active:bg-indigo-800 transition-colors shadow-lg shadow-indigo-500/30">
                    Xác nhận tham gia
                </button>
            ) : (
                <button className="w-full p-3 font-semibold text-indigo-700 bg-indigo-100 rounded-lg hover:bg-indigo-200 transition-colors">
                    Xem biên bản họp
                </button>
            )}
        </footer>
    </div>
  );
};

export default ProfessionalMeetingsDetailScreen;