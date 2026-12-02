import React, { useState } from 'react';
import { CheckCircle2, XCircle, RotateCcw, Trophy, ArrowRight } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/hueData';

export const QuizSection: React.FC = () => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState<(number | null)[]>(
    Array(QUIZ_QUESTIONS.length).fill(null),
  );
  const [isCompleted, setIsCompleted] = useState(false);

  const currentQuestion = QUIZ_QUESTIONS[currentIdx];
  const chosenOption = selectedAnswers[currentIdx];
  const hasAnsweredCurrent = chosenOption !== null;
  const isCorrectCurrent = chosenOption === currentQuestion.correctIndex;

  const totalScore = selectedAnswers.reduce<number>((acc, ans, idx) => {
    if (ans === QUIZ_QUESTIONS[idx].correctIndex) return acc + 1;
    return acc;
  }, 0);

  const handleSelectOption = (optionIndex: number) => {
    if (hasAnsweredCurrent) return;
    setSelectedAnswers((prev) => {
      const next = [...prev];
      next[currentIdx] = optionIndex;
      return next;
    });
  };

  const handleNext = () => {
    if (currentIdx < QUIZ_QUESTIONS.length - 1) {
      setCurrentIdx((prev) => prev + 1);
    } else {
      setIsCompleted(true);
    }
  };

  const handleReset = () => {
    setCurrentIdx(0);
    setSelectedAnswers(Array(QUIZ_QUESTIONS.length).fill(null));
    setIsCompleted(false);
  };

  const getRankInfo = (score: number) => {
    if (score === 5) {
      return {
        title: 'Thổ địa Cố đô Huế xuất sắc',
        message: 'Tuyệt vời! Bạn nắm vững cả di sản kinh thành lẫn tinh hoa ẩm thực đất Thần Kinh.',
      };
    }
    if (score >= 3) {
      return {
        title: 'Hướng dẫn viên Khám phá Huế',
        message: 'Khá lắm! Bạn đã hiểu rất rõ những nét đặc trưng nhất về du lịch và món ngon xứ Huế.',
      };
    }
    return {
      title: 'Tân binh Bên dòng Sông Hương',
      message: 'Hãy ghé lại mục Khám phá và Góc Ẩm thực để đọc thêm mẹo hay rồi thử thách lại nhé!',
    };
  };

  const optionLetters = ['A', 'B', 'C', 'D'];

  return (
    <section
      id="do-vui"
      className="py-16 sm:py-24 border-t border-[#E5DDD0] bg-[#FAF7F2]"
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        <div className="mb-8 sm:mb-10">
          <p className="text-xs font-semibold text-[#5B21B6] tracking-wide mb-2">
            Trò chơi tương tác · 05 câu hỏi kiến thức địa phương
          </p>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-[#1E1B18] text-balance">
            Mini-game: Thử tài Thổ địa xứ Huế
          </h2>
          <p className="text-[#5C534A] mt-2 text-base max-w-2xl">
            Kiểm tra nhanh kiến thức về danh thắng và ẩm thực Thừa Thiên Huế sau chuyến dạo chơi trực tuyến.
          </p>
        </div>

        <div className="bg-white border border-[#E5DDD0] rounded-2xl p-5 sm:p-8 shadow-xs">
          {!isCompleted ? (
            <div>
              {/* Progress Bar & Score Counter */}
              <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#E5DDD0]">
                <div className="text-xs font-medium text-[#5C534A] tabular-nums">
                  Câu <span className="text-[#1E1B18] font-bold">{currentIdx + 1}</span> / {QUIZ_QUESTIONS.length}
                  <span className="mx-2" aria-hidden="true">·</span>
                  <span>{currentQuestion.topicTag}</span>
                </div>
                <div className="text-xs font-semibold text-[#5B21B6] tabular-nums">
                  Điểm hiện tại: {totalScore} / {QUIZ_QUESTIONS.length}
                </div>
              </div>

              <div className="w-full h-1.5 bg-[#F1EBE1] rounded-full overflow-hidden mt-4 mb-6">
                <div
                  className="h-full bg-[#5B21B6] transition-all duration-300"
                  style={{
                    width: `${((currentIdx + (hasAnsweredCurrent ? 1 : 0)) / QUIZ_QUESTIONS.length) * 100}%`,
                  }}
                />
              </div>

              {/* Question */}
              <h3 className="font-display text-2xl sm:text-[26px] font-bold text-[#1E1B18] leading-snug mb-6 text-balance">
                {currentQuestion.question}
              </h3>

              {/* Options */}
              <div className="grid grid-cols-1 gap-3">
                {currentQuestion.options.map((opt, idx) => {
                  const isSelected = chosenOption === idx;
                  const isCorrectOption = idx === currentQuestion.correctIndex;

                  let buttonStyle =
                    'bg-[#FAF7F2] border-[#E5DDD0] text-[#1E1B18] hover:border-[#5B21B6] hover:bg-[#F1EBE1]/70';
                  if (hasAnsweredCurrent) {
                    if (isCorrectOption) {
                      buttonStyle = 'bg-[#ECFDF5] border-[#047857] text-[#064E3B]';
                    } else if (isSelected) {
                      buttonStyle = 'bg-[#FEF2F2] border-[#B91C1C] text-[#7F1D1D]';
                    } else {
                      buttonStyle = 'bg-[#FAF7F2]/60 border-[#E5DDD0] text-[#5C534A] opacity-75';
                    }
                  }

                  return (
                    <button
                      key={idx}
                      type="button"
                      disabled={hasAnsweredCurrent}
                      onClick={() => handleSelectOption(idx)}
                      className={`w-full min-h-[52px] text-left px-4 py-3.5 rounded-xl border transition-colors flex items-center justify-between gap-3 ${buttonStyle} ${
                        hasAnsweredCurrent ? 'cursor-default' : 'cursor-pointer'
                      }`}
                    >
                      <span className="flex items-center gap-3">
                        <span className="w-7 h-7 rounded-md border border-current/20 flex items-center justify-center text-xs font-bold shrink-0 tabular-nums">
                          {optionLetters[idx]}
                        </span>
                        <span className="text-sm sm:text-base font-medium">{opt}</span>
                      </span>

                      {hasAnsweredCurrent && isCorrectOption && (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#047857] shrink-0">
                          <CheckCircle2 className="w-4 h-4" />
                          Đáp án đúng
                        </span>
                      )}
                      {hasAnsweredCurrent && isSelected && !isCorrectOption && (
                        <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#B91C1C] shrink-0">
                          <XCircle className="w-4 h-4" />
                          Chưa đúng
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>

              {/* Explanation & Next Button */}
              {hasAnsweredCurrent && (
                <div className="mt-6 pt-5 border-t border-[#E5DDD0] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="text-sm text-[#3C3630] max-w-2xl">
                    <p className="font-semibold text-[#1E1B18] mb-1">
                      {isCorrectCurrent ? 'Chính xác! Kiến thức bổ sung:' : 'Chưa đúng rồi! Ghi nhớ nhanh:'}
                    </p>
                    <p>{currentQuestion.explanation}</p>
                  </div>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="px-5 py-2.5 rounded-lg bg-[#5B21B6] hover:bg-[#4C1D95] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <span>
                      {currentIdx < QUIZ_QUESTIONS.length - 1 ? 'Câu tiếp theo' : 'Xem kết quả'}
                    </span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          ) : (
            /* Result Screen */
            <div className="py-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-6 pb-6 border-b border-[#E5DDD0]">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-xl bg-[#F1EBE1] border border-[#E5DDD0] flex items-center justify-center text-[#B45309] shrink-0">
                    <Trophy className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-[#5B21B6]">
                      Hoàn thành thử thách · Kết quả: <span className="tabular-nums">{totalScore}/{QUIZ_QUESTIONS.length}</span> câu đúng
                    </p>
                    <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#1E1B18] mt-1">
                      {getRankInfo(totalScore).title}
                    </h3>
                    <p className="text-sm text-[#5C534A] mt-1">
                      {getRankInfo(totalScore).message}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleReset}
                  className="px-5 py-2.5 rounded-lg bg-[#5B21B6] hover:bg-[#4C1D95] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 inline-flex items-center justify-center gap-2 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                  Chơi lại từ đầu
                </button>
              </div>

              {/* Quick Answer Review */}
              <div className="mt-6 space-y-3">
                <h4 className="text-sm font-semibold text-[#1E1B18]">Tổng hợp đáp án đúng:</h4>
                {QUIZ_QUESTIONS.map((q, idx) => {
                  const wasRight = selectedAnswers[idx] === q.correctIndex;
                  return (
                    <div
                      key={q.id}
                      className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-3.5 rounded-xl bg-[#FAF7F2] border border-[#E5DDD0] text-sm"
                    >
                      <div className="min-w-0">
                        <span className="font-semibold text-[#1E1B18] tabular-nums">
                          Câu {idx + 1}:
                        </span>{' '}
                        <span className="text-[#3C3630]">{q.options[q.correctIndex]}</span>
                      </div>
                      <span
                        className={`inline-flex items-center gap-1 text-xs font-semibold shrink-0 ${
                          wasRight ? 'text-[#047857]' : 'text-[#B91C1C]'
                        }`}
                      >
                        {wasRight ? (
                          <>
                            <CheckCircle2 className="w-4 h-4" /> Trả lời đúng
                          </>
                        ) : (
                          <>
                            <XCircle className="w-4 h-4" /> Cần xem lại
                          </>
                        )}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
