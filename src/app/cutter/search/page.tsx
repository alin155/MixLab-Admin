"use client";

import { useState, useEffect, useCallback } from "react";
import { Search, X, Video, Clock, User } from "lucide-react";
import { useRouter } from "next/navigation";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface SearchResult {
  source_video_id: string;
  title: string;
  lecturer: string;
  course: string;
  duration_ms: number;
  match_text: string;
  match_begin_ms: number;
  match_end_ms: number;
}

function formatMs(ms: number): string {
  const s = Math.floor(ms / 1000);
  const m = Math.floor(s / 60);
  const sec = s % 60;
  return `${m.toString().padStart(2, "0")}:${sec.toString().padStart(2, "0")}`;
}

function formatDuration(ms: number): string {
  const totalSec = Math.floor(ms / 1000);
  const h = Math.floor(totalSec / 3600);
  const m = Math.floor((totalSec % 3600) / 60);
  const s = totalSec % 60;
  return h > 0 ? `${h}:${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}` : `${m}:${s.toString().padStart(2, "0")}`;
}

const courseCategories = [
  { name: "线性代数", count: 45 },
  { name: "高等数学", count: 38 },
  { name: "概率论", count: 32 },
  { name: "数值分析", count: 28 },
  { name: "应用数学", count: 25 },
  { name: "离散数学", count: 21 },
];

export default function CutterSearch() {
  const router = useRouter();
  const [query, setQuery] = useState("线性代数");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [loading, setLoading] = useState(false);
  const [totalResults, setTotalResults] = useState(0);

  const doSearch = useCallback(async (q: string) => {
    if (!q.trim()) {
      setResults([]);
      setTotalResults(0);
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(`/api/cutter/source-search?query=${encodeURIComponent(q)}&limit=20`);
      const json = await res.json();
      if (json.data?.items) {
        setResults(json.data.items);
        setTotalResults(json.data.items.length);
      }
    } catch (err) {
      console.error("Search failed:", err);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    doSearch(query);
  }, [query, doSearch]);

  const highlightText = (text: string, keyword: string) => {
    if (!keyword) return text;
    const parts = text.split(new RegExp(`(${keyword.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")})`, "gi"));
    return parts.map((part, i) =>
      part.toLowerCase() === keyword.toLowerCase() ? (
        <mark key={i} className="bg-primary/20 text-foreground px-0.5 rounded">{part}</mark>
      ) : (
        part
      )
    );
  };

  return (
    <div className="flex gap-6">
      {/* 主内容 */}
      <div className="flex-1 min-w-0 space-y-4">
        {/* 搜索框 */}
        <div className="relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="搜索文案内容..."
            className="bg-card border border-border rounded-xl pl-12 pr-10 h-12 text-base shadow-card"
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

        {/* 筛选行 */}
        <div className="flex items-center gap-3">
          <Select defaultValue="all">
            <SelectTrigger className="w-36 bg-card border-border h-9 text-sm">
              <SelectValue placeholder="全部课程" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">全部课程</SelectItem>
              {courseCategories.map((c) => (
                <SelectItem key={c.name} value={c.name}>{c.name}</SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select defaultValue="all">
            <SelectTrigger className="w-36 bg-card border-border h-9 text-sm">
              <SelectValue placeholder="全部讲师" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">全部讲师</SelectItem>
              <SelectItem value="张教授">张教授</SelectItem>
              <SelectItem value="李教授">李教授</SelectItem>
              <SelectItem value="王教授">王教授</SelectItem>
            </SelectContent>
          </Select>
          <span className="text-sm text-muted-foreground ml-auto">
            找到 <strong className="text-foreground">{totalResults}</strong> 个匹配结果
          </span>
        </div>

        {/* 搜索结果 */}
        {loading ? (
          <div className="space-y-3">
            {[1, 2, 3].map((i) => (
              <Card key={i} className="shadow-card">
                <CardContent className="p-4"><div className="h-16 bg-muted animate-pulse rounded" /></CardContent>
              </Card>
            ))}
          </div>
        ) : (
          <div className="space-y-3">
            {results.map((item) => (
              <Card
                key={item.source_video_id}
                className="shadow-card hover:shadow-float transition-shadow cursor-pointer"
                onClick={() => router.push(`/cutter/detail/${item.source_video_id}`)}
              >
                <CardContent className="p-4 flex gap-4">
                  {/* 封面 */}
                  <div className="w-28 h-20 bg-muted rounded-lg shrink-0 flex items-center justify-center">
                    <Video className="w-8 h-8 text-muted-foreground/40" />
                  </div>
                  {/* 信息 */}
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-sm mb-1 truncate">{item.title}</h3>
                    <div className="flex items-center gap-3 text-xs text-muted-foreground mb-2">
                      <span className="flex items-center gap-1"><User className="w-3 h-3" />{item.lecturer}</span>
                      <span>{item.course}</span>
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{formatDuration(item.duration_ms)}</span>
                    </div>
                    <p className="text-sm text-foreground/80 line-clamp-2">
                      &ldquo;{highlightText(item.match_text, query)}&rdquo;
                    </p>
                    <p className="text-xs text-primary mt-1">
                      匹配位置: {formatMs(item.match_begin_ms)} - {formatMs(item.match_end_ms)}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* 右侧面板 */}
      <div className="w-56 shrink-0 space-y-4">
        <Card className="shadow-card">
          <CardContent className="p-4">
            <h3 className="font-semibold text-sm mb-3">素材库概览</h3>
            <div className="text-2xl font-bold text-primary mb-1">1,089</div>
            <p className="text-xs text-muted-foreground">Ready 素材</p>
          </CardContent>
        </Card>
        <Card className="shadow-card">
          <CardContent className="p-4">
            <h3 className="font-semibold text-sm mb-3">课程分类</h3>
            <div className="space-y-2">
              {courseCategories.map((cat) => (
                <div
                  key={cat.name}
                  className="flex items-center justify-between text-sm cursor-pointer hover:text-primary transition-colors"
                  onClick={() => setQuery(cat.name)}
                >
                  <span>{cat.name}</span>
                  <span className="text-xs text-muted-foreground">{cat.count}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
