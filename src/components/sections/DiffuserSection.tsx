"use client";

import { motion } from "framer-motion";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Package, Banknote, TrendingUp, MessageCircle, Eye, Upload, Clock } from "lucide-react";

const influencers = [
  { rank: 1, name: "mingjikim", views: "14.8만", comments: 32 },
  { rank: 2, name: "haboozak", views: "3.1만", comments: 12 },
  { rank: 3, name: "ddcollect.zip", views: "1,271", comments: 2 },
];

const processSteps = [
  { step: 1, title: "예약 고객 수집", desc: "네이버플레이스 예약 고객 대상 구글폼 전송" },
  { step: 2, title: "데이터 정리", desc: "구글폼 답변 고객 파일 정리" },
  { step: 3, title: "정보 관리", desc: "NOTION, KAKAOTALK 정보 정리" },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export function DiffuserSection() {
  return (
    <section className="py-16 md:py-24">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex items-center gap-4 mb-12"
        >
          <div className="flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-pink-600 to-rose-600 font-bold text-xl shadow-lg shadow-pink-500/30">
            <span className="text-violet-700 font-extrabold">01</span>
          </div>
          <div>
            <h2 className="text-3xl md:text-4xl font-bold">뿌리는 덕질 디퓨저</h2>
            <p className="text-muted-foreground mt-1">인플루언서 협업 및 현황</p>
          </div>
        </motion.div>

        {/* Stats Cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10"
        >
          <motion.div variants={itemVariants}>
            <Card className="relative overflow-hidden border-0 bg-gradient-to-br from-pink-500/10 to-rose-500/10">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">예약 확정</p>
                    <p className="text-3xl font-bold text-pink-600">33개</p>
                  </div>
                  <div className="w-12 h-12 rounded-xl bg-pink-500/20 flex items-center justify-center">
                    <Package className="w-6 h-6 text-pink-600" />
                  </div>
                </div>
                <p className="text-xs text-muted-foreground mt-3">12월 29일 기준</p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card className="relative overflow-hidden border-0 bg-gradient-to-br from-emerald-500/10 to-green-500/10">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">현재 매출</p>
                    <p className="text-3xl font-bold text-emerald-600">1,584,000</p>
                  </div>
                  <div className="w-12 h-12 rounded-xl bg-emerald-500/20 flex items-center justify-center">
                    <Banknote className="w-6 h-6 text-emerald-600" />
                  </div>
                </div>
                <p className="text-xs text-muted-foreground mt-3">원</p>
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card className="relative overflow-hidden border-0 bg-gradient-to-br from-blue-500/10 to-indigo-500/10">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">업로드 완료</p>
                    <p className="text-3xl font-bold text-blue-600">3건</p>
                  </div>
                  <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center">
                    <Upload className="w-6 h-6 text-blue-600" />
                  </div>
                </div>
                <Progress value={23} className="mt-3 h-2" />
              </CardContent>
            </Card>
          </motion.div>

          <motion.div variants={itemVariants}>
            <Card className="relative overflow-hidden border-0 bg-gradient-to-br from-amber-500/10 to-orange-500/10">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">업로드 예정</p>
                    <p className="text-3xl font-bold text-amber-600">10건</p>
                  </div>
                  <div className="w-12 h-12 rounded-xl bg-amber-500/20 flex items-center justify-center">
                    <Clock className="w-6 h-6 text-amber-600" />
                  </div>
                </div>
                <p className="text-xs text-muted-foreground mt-3">진행 예정</p>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>

        {/* Influencer List */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-10"
        >
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-primary" />
                인플루언서 협업 현황
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {influencers.map((inf, index) => (
                  <motion.div
                    key={inf.name}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="flex items-center gap-4 p-4 rounded-xl bg-muted/50 hover:bg-muted transition-colors"
                  >
                    <div className="flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-br from-pink-100 to-rose-100 text-violet-700 font-bold text-sm">
                      {inf.rank}
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold">{inf.name}</p>
                      <div className="flex items-center gap-4 mt-1">
                        <span className="flex items-center gap-1 text-sm text-emerald-600">
                          <Eye className="w-4 h-4" />
                          {inf.views}
                        </span>
                        <span className="flex items-center gap-1 text-sm text-blue-600">
                          <MessageCircle className="w-4 h-4" />
                          {inf.comments}건
                        </span>
                      </div>
                    </div>
                    <Badge variant="secondary">업로드 완료</Badge>
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Process Flow */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <Card>
            <CardHeader>
              <CardTitle>디퓨저 관리 프로세스</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {processSteps.map((step, index) => (
                  <motion.div
                    key={step.step}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.15 }}
                    className="relative"
                  >
                    <div className="text-center p-6 rounded-2xl bg-gradient-to-br from-muted/50 to-muted border border-border/50">
                      <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-gradient-to-br from-pink-100 to-rose-100 flex items-center justify-center text-violet-700 font-bold">
                        {step.step}
                      </div>
                      <h4 className="font-semibold mb-2">{step.title}</h4>
                      <p className="text-sm text-muted-foreground">{step.desc}</p>
                    </div>
                    {index < processSteps.length - 1 && (
                      <div className="hidden md:block absolute top-1/2 -right-3 transform -translate-y-1/2 text-2xl text-muted-foreground">
                        →
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
