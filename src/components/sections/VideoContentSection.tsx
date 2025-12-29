"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Lightbulb, AlertTriangle, ExternalLink, Play, Users, BarChart3 } from "lucide-react";
import Image from "next/image";

const references = [
  {
    id: 1,
    name: "아주경제 '전국 AI 스피커 자랑'",
    type: "기획형",
    uploadDate: "7년 전",
    views: "190만 회",
    link: "https://www.youtube.com/watch?v=EBfOfylYfu0",
    color: "from-blue-500 to-indigo-500",
    features: [
      { title: "AI 특징 요소별 설명 + 미션", desc: "각각의 AI 스피커에게 퀴즈를 내서 정답을 맞추게 하는 방식", image: "/picture/1-1.png" },
      { title: "평가 지표 정량화", desc: "점수를 숫자로 명확하게 나타내어 승패를 직관적으로 보여줌", image: "/picture/1-2.png" },
      { title: "시리즈화 전략", desc: "1탄: 퀴즈대결 / 2탄: 속도대결 (80만 회)", image: "/picture/1-3.png" },
      { title: "구독자 참여 유도", desc: "리퀘스트, 비하인드, 후속편 등으로 시청자 참여 극대화", image: "/picture/1-4.png" },
    ],
    insight: "간접 광고(수익성)와 재미를 모두 다 잡은 컨텐츠",
    warning: "동일한 내용 반복 시 조회수 급락 (190만 → 12만, 댓글 533개 → 73개)",
  },
  {
    id: 2,
    name: "SBS 'AI vs 인간'",
    type: "기획형",
    uploadDate: "4년 전",
    views: "11만~60만 회",
    link: "https://www.youtube.com/watch?v=bn4JOwDDAvY",
    color: "from-rose-500 to-pink-500",
    features: [
      { title: "각 분야 전문가 섭외", desc: "프로파일러, 주식 고수 등 분야별 전문가를 섭외하고 재미있는 미션 설정", image: null },
      { title: "미션 달성 여부로 평가", desc: "폭탄을 든 범인 찾기, 한 달 동안 1억으로 수익 내기 등 명확한 미션 기준", image: "/picture/2-1.png" },
    ],
    insight: null,
    warning: null,
  },
  {
    id: 3,
    name: "카이스트 '붙어볼카'",
    type: "기획형",
    uploadDate: "4개월 전",
    views: "9.8천 회",
    link: "https://www.youtube.com/watch?v=f5mOHF7Svcg",
    color: "from-cyan-500 to-teal-500",
    features: [
      { title: "병맛(?) 재미 요소", desc: "피지컬 AI 없이 시각화로 구현. '먼데이' 캐릭터로 재미 추구", image: "/picture/3-1.png" },
      { title: "댓글 이벤트", desc: "시청자 참여를 유도하는 댓글 이벤트 진행", image: "/picture/3-2.png" },
    ],
    insight: "투표 후 후속편으로 결과와 비하인드를 풀어내는 방식으로 시리즈 진행 제안",
    warning: null,
  },
];

export function VideoContentSection() {
  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 mb-8"
        >
          <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-cyan-600 to-blue-600 font-bold text-xl shadow-lg shadow-cyan-500/30">
            <span className="text-violet-700 font-extrabold">03</span>
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl font-bold">영상 컨텐츠 컨셉</h2>
            <p className="text-muted-foreground mt-1">AI vs 인간 대결 콘텐츠</p>
          </div>
        </motion.div>

        {/* Main Concept */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-12"
        >
          <Card className="border-2 border-primary/20 bg-gradient-to-br from-primary/5 to-accent/5">
            <CardContent className="p-8 text-center">
              <h3 className="text-2xl md:text-3xl font-bold mb-6">
                "인간시대의 끝이 도래했나?"
              </h3>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <div className="px-6 py-3 rounded-xl bg-rose-500/10 border border-rose-500/20">
                  <p className="text-sm text-rose-600 dark:text-rose-400">
                    AI 승리 시: "인간 시대의 끝에 한 발자국 가까워졌습니다"
                  </p>
                </div>
                <div className="px-6 py-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
                  <p className="text-sm text-emerald-600 dark:text-emerald-400">
                    인간 승리 시: "인간 시대의 끝은 아직 오지 않았습니다"
                  </p>
                </div>
              </div>
              <p className="text-xs text-muted-foreground mt-4">
                * 블리츠크랭크에서 차용, 김주연 아이디어
              </p>
            </CardContent>
          </Card>
        </motion.div>

        {/* Consideration */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-12"
        >
          <h3 className="text-xl font-semibold mb-4">사전 고려사항</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Card className="bg-muted/50">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center shrink-0">
                    <Play className="w-5 h-5 text-blue-500" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">기획형 촬영</h4>
                    <p className="text-sm text-muted-foreground">
                      요리 대결처럼 동일 공간에서 로봇과 인간이 함께 미션을 수행
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
            <Card className="bg-muted/50">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-lg bg-violet-500/20 flex items-center justify-center shrink-0">
                    <Users className="w-5 h-5 text-violet-500" />
                  </div>
                  <div>
                    <h4 className="font-semibold mb-1">개별 촬영</h4>
                    <p className="text-sm text-muted-foreground">
                      사진 대결처럼 로봇과 인간 사진사의 촬영 과정을 각각 따로 담는 방식
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </motion.div>

        {/* References */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <h3 className="text-xl font-semibold mb-6">레퍼런스 분석</h3>
          <div className="space-y-8">
            {references.map((ref, refIndex) => (
              <motion.div
                key={ref.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: refIndex * 0.1 }}
              >
                <Card className="overflow-hidden">
                  {/* Reference Header */}
                  <div className={`p-6 bg-gradient-to-r ${ref.color}`}>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="flex items-center gap-3">
                        <span className="flex items-center justify-center w-10 h-10 rounded-xl bg-violet-100 text-violet-700 font-bold">
                          {String(ref.id).padStart(2, "0")}
                        </span>
                        <div>
                          <h4 className="font-semibold text-lg text-violet-900">{ref.name}</h4>
                          <div className="flex items-center gap-3 mt-1 text-sm text-violet-700">
                            <span>{ref.uploadDate}</span>
                            <span>•</span>
                            <span className="font-medium">{ref.views}</span>
                          </div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant="secondary" className="bg-violet-100 text-violet-700 hover:bg-violet-200">
                          {ref.type}
                        </Badge>
                        <a
                          href={ref.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1 text-sm text-violet-700 hover:underline"
                        >
                          YouTube <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </div>
                  </div>

                  {/* Features */}
                  <CardContent className="p-6">
                    <div className="space-y-6">
                      {ref.features.map((feature, index) => (
                        <motion.div
                          key={index}
                          initial={{ opacity: 0 }}
                          whileInView={{ opacity: 1 }}
                          viewport={{ once: true }}
                          transition={{ delay: index * 0.1 }}
                          className="flex flex-col md:flex-row gap-4 p-4 rounded-xl bg-muted/50"
                        >
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <span className="flex items-center justify-center w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs font-bold">
                                {index + 1}
                              </span>
                              <h5 className="font-semibold">{feature.title}</h5>
                            </div>
                            <p className="text-sm text-muted-foreground ml-8">{feature.desc}</p>
                          </div>
                          {feature.image && (
                            <div className="w-full md:w-48 h-32 rounded-lg overflow-hidden bg-muted shrink-0 relative">
                              <Image
                                src={feature.image}
                                alt={feature.title}
                                fill
                                className="object-cover"
                              />
                            </div>
                          )}
                        </motion.div>
                      ))}
                    </div>

                    {/* Insight & Warning */}
                    {(ref.insight || ref.warning) && (
                      <>
                        <Separator className="my-6" />
                        <div className="space-y-4">
                          {ref.insight && (
                            <div className="flex items-start gap-3 p-4 rounded-xl bg-blue-500/10 border border-blue-500/20">
                              <Lightbulb className="w-5 h-5 text-blue-500 shrink-0 mt-0.5" />
                              <div>
                                <h5 className="font-semibold text-blue-700 dark:text-blue-400 mb-1">Key Insight</h5>
                                <p className="text-sm text-muted-foreground">{ref.insight}</p>
                              </div>
                            </div>
                          )}
                          {ref.warning && (
                            <div className="flex items-start gap-3 p-4 rounded-xl bg-amber-500/10 border border-amber-500/20">
                              <AlertTriangle className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
                              <div>
                                <h5 className="font-semibold text-amber-700 dark:text-amber-400 mb-1">주의사항</h5>
                                <p className="text-sm text-muted-foreground">{ref.warning}</p>
                              </div>
                            </div>
                          )}
                        </div>
                      </>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
