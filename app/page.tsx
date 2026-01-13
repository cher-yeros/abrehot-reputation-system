import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import { FileText, Gamepad2, Trophy, TrendingUp, Eye, Heart, Share2 } from 'lucide-react';
import {
  getFeaturedArticles,
  getTopContributors,
  getTopReaders,
  badges,
  getUserById,
} from '@/lib/data';

export default function Home() {
  const featuredArticles = getFeaturedArticles();
  const topContributors = getTopContributors();
  const topReaders = getTopReaders();
  const currentUser = getUserById('user1'); // Mock current user

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      {/* Hero Section with CTAs */}
      <section className="text-center space-y-6 py-12">
        <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
          Welcome to Magazine Platform
        </h1>
        <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
          Share your stories, engage with readers, and earn rewards through
          our gamified platform.
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Link href="/submit">
            <Button size="lg" className="gap-2">
              <FileText className="h-5 w-5" />
              Submit Article
            </Button>
          </Link>
          <Link href="/games">
            <Button size="lg" variant="outline" className="gap-2">
              <Gamepad2 className="h-5 w-5" />
              Play Game
            </Button>
          </Link>
          <Link href="/leaderboard">
            <Button size="lg" variant="outline" className="gap-2">
              <Trophy className="h-5 w-5" />
              View Leaderboard
            </Button>
          </Link>
        </div>
      </section>

      {/* Featured Articles Carousel */}
      <section>
        <h2 className="text-2xl font-bold mb-6">Featured Articles</h2>
        <div className="relative px-12">
          <Carousel className="w-full">
            <CarouselContent>
              {featuredArticles.map((article) => (
                <CarouselItem key={article.id} className="md:basis-1/2 lg:basis-1/3">
                  <Card className="h-full">
                    <div className="relative h-48 w-full overflow-hidden rounded-t-lg">
                      <Image
                        src={article.image}
                        alt={article.title}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <CardHeader>
                      <div className="flex items-center justify-between mb-2">
                        <Badge variant="secondary">{article.category}</Badge>
                        <span className="text-sm text-muted-foreground">
                          {article.publishedAt}
                        </span>
                      </div>
                      <CardTitle className="line-clamp-2">{article.title}</CardTitle>
                      <CardDescription>By {article.authorName}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex items-center gap-4 text-sm text-muted-foreground">
                        <div className="flex items-center gap-1">
                          <Eye className="h-4 w-4" />
                          {article.views}
                        </div>
                        <div className="flex items-center gap-1">
                          <Heart className="h-4 w-4" />
                          {article.likes}
                        </div>
                        <div className="flex items-center gap-1">
                          <Share2 className="h-4 w-4" />
                          {article.shares}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </CarouselItem>
              ))}
            </CarouselContent>
            <CarouselPrevious />
            <CarouselNext />
          </Carousel>
        </div>
      </section>

      {/* Quick Stats */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Top Contributors */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Top Contributors
            </CardTitle>
            <CardDescription>Highest points this month</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {topContributors.slice(0, 3).map((contributor, index) => (
              <div key={contributor.id} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-lg font-bold text-muted-foreground">
                    #{index + 1}
                  </span>
                  <Avatar>
                    <AvatarImage src={contributor.avatar} alt={contributor.name} />
                    <AvatarFallback>{contributor.name[0]}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium">{contributor.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {contributor.points} pts
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Top Readers */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Eye className="h-5 w-5" />
              Top Readers
            </CardTitle>
            <CardDescription>Most engaged readers</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {topReaders.slice(0, 3).map((reader, index) => (
              <div key={reader.id} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-lg font-bold text-muted-foreground">
                    #{index + 1}
                  </span>
                  <Avatar>
                    <AvatarImage src={reader.avatar} alt={reader.name} />
                    <AvatarFallback>{reader.name[0]}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-medium">{reader.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {reader.points} pts
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Badges Earned */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Trophy className="h-5 w-5" />
              Your Badges
            </CardTitle>
            <CardDescription>
              {currentUser?.badges.length || 0} achievements unlocked
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex flex-wrap gap-2">
              {currentUser?.badges.map((badgeId) => {
                const badge = badges.find((b) => b.id === badgeId);
                if (!badge) return null;
                return (
                  <Badge key={badgeId} variant="secondary" className="text-lg p-2">
                    <span className="mr-2">{badge.icon}</span>
                    {badge.name}
                  </Badge>
                );
              })}
            </div>
            {(!currentUser?.badges.length || currentUser.badges.length === 0) && (
              <p className="text-sm text-muted-foreground mt-4">
                Start contributing to earn badges!
              </p>
            )}
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
