"use client";

import { useState } from "react";
import {
  Search,
  X,
  Clapperboard,
  LogOut,
} from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import Link from "next/link";

interface SearchResult {
  id: string;
  title: string;
  lecturer: string;
  duration: string;
  excerpt: string;
  matchStart: string;
  matchEnd: string;
}

const mockResults: SearchResult[] = [
  { id: "V000001", title: "5月6日-线性代数第3讲", lecturer: "张教授", duration: "45:30", excerpt: "今天我们来讲线性代数中的矩阵运算...", matchStart: "03:25", matchEnd: "05:40" },
  { id: "V000002", title: "5月8日-线性代数第4讲", lecturer: "张教授", duration: "42:15", excerpt: "线性代数的向量空间是...", matchStart: "12:10", matchEnd: "14:30" },
  { id: "V000003", title: "5月10日-线性代数复习", lecturer: "张教授", duration: "55:20", excerpt: "回顾线性代数的核心概念...", matchStart: "01:05", matchEnd: "03:20" },
  { id: "V000004", title: "5月6日-高等数学第7讲", lecturer: "李教授", duration: "52:15", excerpt: "这个定理与线性代数中的...", matchStart: "25:40", matchEnd: "27:15" },
  { id: "V000005", title: "5月12日-数值分析第2讲", lecturer: "王教授", duration: "35:20", excerpt: "数值方法在线性代数方程组...", matchStart: "08:30", matchEnd: "10:45" },
  { id: "V000006", title: "5月14日-应用数学第3讲", lecturer: "赵教授", duration: "48:10", excerpt: "线性代数在工程中的应用...", matchStart: "20:15", matchEnd: "22:30" },
];

const courseStats = [
  { name: "线性代数", count: 45 },
  { name: "高等数学", count: 38 },
  { name: "概率论", count: 32 },
  { name: "数值分析", count: 28 },
  { name: "应用数学", count: 25 },
  { name: "离散数学", count: 21 },
];

function HighlightedText({ text, keyword }: { text: string; keyword: string }) {
  if (!keyword) return <>{text}</>;
  const parts = text.split(keyword);
  return (
    <>
      {parts.map((part, i) => (
        <span key={i}>
          {part}
          {i < parts.length - 1 && (
            <mark className="bg-primary/20 text-primary rounded px-0.5">
              {keyword}
            </mark>
          )}
        </span>
      ))}
    </>
  );
}

export default function CutterSearch() {
  const [query, setQuery] = useState("线性代数");

  return (
    <div className="flex-1 flex flex-col h-full">
      {/* 搜索区域 */}
      <div className="p-6 pb-4 space-y-3">
        <div className="relative max-w-2xl">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            placeholder="搜索文案内容..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="bg-muted border-none pl-12 h-12 text-base rounded-xl"
          />
          {query && (
            <Button
              variant="ghost"
              size="sm"
              className="absolute right-2 top-1/2 -translate-y-1/2 h-8 w-8 p-0"
              onClick={() => setQuery("")}
            >
              <X className="w-4 h-4" />
            </Button>
          )}
        </div>
        <div className="flex items-center gap-4">
          <Select defaultValue="all">
            <SelectTrigger className="w-32 bg-muted border-none h-8 text-sm">
              <SelectValue placeholder="全部课程" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">全部课程</SelectItem>
              {courseStats.map((c) => (
                <SelectItem key={c.name} value={c.name}>
                  {c.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select defaultValue="all">
            <SelectTrigger className="w-32 bg-muted border-none h-8 text-sm">
              <SelectValue placeholder="全部讲师" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">全部讲师</SelectItem>
              <SelectItem value="zhang">张教授</SelectItem>
              <SelectItem value="li">李教授</SelectItem>
              <SelectItem value="wang">王教授</SelectItem>
              <SelectItem value="zhao">赵教授</SelectItem>
            </SelectContent>
          </Select>
          <span className="text-sm text-muted-foreground">
            找到 <span className="font-medium text-foreground">15</span> 个匹配结果
          </span>
        </div>
      </div>

      {/* 内容区 - 双栏 */}
      <div className="flex-1 flex gap-6 px-6 pb-6 min-h-0">
        {/* 搜索结果列表 */}
        <div className="flex-1 space-y-3 overflow-y-auto">
          {mockResults.map((r) => (
            <Card key={r.id} className="shadow-card hover:shadow-float transition-shadow">
              <CardContent className="p-4">
                <div className="flex gap-4">
                  {/* 缩略图 */}
                  <div className="w-32 h-24 rounded-lg bg-muted shrink-0 flex items-center justify-center">
                    <Clapperboard className="w-6 h-6 text-muted-foreground" />
                  </div>
                  {/* 信息 */}
                  <div className="flex-1 min-w-0">
                    <Link
                      href={`/cutter/detail?id=${r.id}`}
                      className="font-medium text-sm hover:text-primary transition-colors"
                    >
                      {r.title}
                    </Link>
                    <p className="text-xs text-muted-foreground mt-1">
                      {r.lecturer} | {r.duration}
                    </p>
                    <p className="text-sm mt-2 line-clamp-2">
                      <HighlightedText text={r.excerpt} keyword={query} />
                    </p>
                    <p className="text-xs text-primary mt-1.5">
                      匹配位置：{r.matchStart} - {r.matchEnd}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* 右侧素材库概览 */}
        <div className="w-56 shrink-0 space-y-4">
          <Card className="shadow-card">
            <CardContent className="p-4">
              <p className="text-sm font-semibold mb-1">素材库统计</p>
              <p className="text-2xl font-bold text-primary">1,089</p>
              <p className="text-xs text-muted-foreground">Ready 素材</p>
            </CardContent>
          </Card>
          <Card className="shadow-card">
            <CardContent className="p-4">
              <p className="text-sm font-semibold mb-3">按课程分组</p>
              <div className="space-y-2">
                {courseStats.map((c) => (
                  <div
                    key={c.name}
                    className="flex items-center justify-between text-sm cursor-pointer hover:text-primary transition-colors"
                  >
                    <span>{c.name}</span>
                    <span className="text-muted-foreground">{c.count}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
