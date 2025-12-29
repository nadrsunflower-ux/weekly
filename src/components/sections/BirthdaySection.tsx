"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Calendar, CheckCircle2, Circle, AlertTriangle, Users } from "lucide-react";

const timeline = [
  { date: "12월 16일 (화)", content: "박건욱 기획안 작성 마감", completed: true },
  { date: "12월 21일 (일)", content: "투바투 태현 기획안 작성 마감", completed: true },
  { date: "12월 23일 (화)", content: "박건욱 이벤트 업로드", completed: true },
];

const completedTasks = [
  "서치벤 풀기",
  "이벤트 기획안 작성",
  "이벤트 멘트 작성 및 업로드",
  "오프메이트, 덕플레이스 등 웹사이트 업로드",
  "데코 소품 서치 및 준비",
];

const pendingTasks = [
  "이벤트 굿즈 구성",
  "이벤트 멘트 작성",
  "데코 소품 준비",
];

export function BirthdaySection() {
  return (
    <section className="py-16 md:py-24 bg-muted/30">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 mb-12"
        >
          <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-600 to-purple-600 font-bold text-xl shadow-lg shadow-violet-500/30">
            <span className="text-violet-700 font-extrabold">02</span>
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl font-bold">Birthday Event</h2>
            <p className="text-muted-foreground mt-1">생일 이벤트 진행 현황</p>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Status & Timeline */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Card className="h-full">
              <CardHeader>
                <div className="flex items-center justify-between">
                  <CardTitle className="flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-primary" />
                    진행 현황
                  </CardTitle>
                  <Badge className="bg-amber-500/20 text-amber-600 hover:bg-amber-500/30">
                    <Users className="w-3 h-3 mr-1" />
                    인수인계 진행 중
                  </Badge>
                </div>
              </CardHeader>
              <CardContent>
                <div className="mb-6 p-4 rounded-xl bg-violet-500/10 border border-violet-500/20">
                  <p className="text-sm text-violet-700 dark:text-violet-300 font-medium">
                    류다혜에게 인수인계 진행 중
                  </p>
                </div>

                <h4 className="font-semibold mb-4 text-sm text-muted-foreground uppercase tracking-wide">
                  일정 타임라인
                </h4>
                <div className="relative ml-2">
                  {timeline.map((item, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, x: -10 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.1 }}
                      className="relative pl-8 pb-6 last:pb-0 border-l-2 border-primary/20"
                    >
                      <div className="absolute left-[-5px] top-0 w-3 h-3 rounded-full bg-primary" />
                      <p className="text-xs font-medium text-primary mb-1">{item.date}</p>
                      <p className="text-sm">{item.content}</p>
                    </motion.div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Checklist */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <Card className="h-full">
              <CardHeader>
                <CardTitle>인수인계 현황</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Completed Tasks */}
                <div className="p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/20">
                  <h4 className="font-semibold text-emerald-700 dark:text-emerald-400 mb-3 flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4" />
                    완료된 항목
                  </h4>
                  <div className="space-y-2">
                    {completedTasks.map((task, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.05 }}
                        className="flex items-center gap-2 text-sm text-muted-foreground"
                      >
                        <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                        <span>{task}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                <Separator />

                {/* Pending Tasks */}
                <div className="p-4 rounded-xl bg-amber-500/10 border border-amber-500/20">
                  <h4 className="font-semibold text-amber-700 dark:text-amber-400 mb-3 flex items-center gap-2">
                    <Circle className="w-4 h-4" />
                    남은 작업
                  </h4>
                  <div className="space-y-2">
                    {pendingTasks.map((task, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        transition={{ delay: index * 0.05 }}
                        className="flex items-center gap-2 text-sm text-muted-foreground"
                      >
                        <Circle className="w-4 h-4 text-amber-500 shrink-0" />
                        <span>{task}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                {/* Warning Box */}
                <div className="p-4 rounded-xl bg-rose-500/10 border border-rose-500/20">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="w-5 h-5 text-rose-500 shrink-0 mt-0.5" />
                    <div>
                      <h4 className="font-semibold text-rose-700 dark:text-rose-400 mb-1">
                        예상 소요 기간
                      </h4>
                      <p className="text-sm text-muted-foreground">
                        남은 작업으로 인해 <span className="font-semibold text-foreground">30일~60일</span> 정도 더 소요될 것으로 예상
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
