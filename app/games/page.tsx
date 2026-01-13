'use client';

import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Gamepad2, QrCode, Trophy, Star, Puzzle, BookOpen, CheckCircle2 } from 'lucide-react';
import { games, badges, getUserById } from '@/lib/data';

export default function GamesPage() {
  const [qrCode, setQrCode] = useState('');
  const [gameCompleted, setGameCompleted] = useState<string | null>(null);
  const currentUser = getUserById('user1'); // Mock current user

  const handleGameComplete = (gameId: string) => {
    setGameCompleted(gameId);
    setTimeout(() => setGameCompleted(null), 3000);
  };

  const gameIcons = {
    puzzle: Puzzle,
    quiz: BookOpen,
    'literary-challenge': Star,
  };

  return (
    <div className="container mx-auto px-4 py-8 space-y-8">
      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold flex items-center justify-center gap-2">
          <Gamepad2 className="h-8 w-8" />
          Reader Games & Challenges
        </h1>
        <p className="text-muted-foreground">
          Play interactive games, scan QR codes, and earn points and badges
        </p>
      </div>

      {/* Points and Badges Tracker */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardContent className="pt-6">
            <div className="text-center space-y-2">
              <p className="text-3xl font-bold">{currentUser?.points || 0}</p>
              <p className="text-sm text-muted-foreground">Total Points</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center space-y-2">
              <p className="text-3xl font-bold">{currentUser?.badges.length || 0}</p>
              <p className="text-sm text-muted-foreground">Badges Earned</p>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="text-center space-y-2">
              <p className="text-3xl font-bold">{games.length}</p>
              <p className="text-sm text-muted-foreground">Games Available</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="games" className="space-y-4">
        <TabsList>
          <TabsTrigger value="games">Interactive Games</TabsTrigger>
          <TabsTrigger value="qr-scanner">QR Scanner</TabsTrigger>
          <TabsTrigger value="badges">Your Badges</TabsTrigger>
        </TabsList>

        <TabsContent value="games" className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {games.map((game) => {
              const GameIcon = gameIcons[game.type] || Gamepad2;
              return (
                <Card key={game.id} className="relative">
                  <CardHeader>
                    <div className="flex items-center justify-between mb-2">
                      <GameIcon className="h-8 w-8 text-primary" />
                      <Badge variant="secondary">{game.points} pts</Badge>
                    </div>
                    <CardTitle>{game.name}</CardTitle>
                    <CardDescription>{game.description}</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div className="space-y-2">
                      <p className="text-sm text-muted-foreground">
                        Type: <span className="capitalize">{game.type.replace('-', ' ')}</span>
                      </p>
                      <p className="text-sm font-medium">
                        Rewards: {game.points} points
                      </p>
                    </div>
                    <Button
                      className="w-full"
                      onClick={() => handleGameComplete(game.id)}
                    >
                      {gameCompleted === game.id ? (
                        <>
                          <CheckCircle2 className="h-4 w-4 mr-2" />
                          Completed!
                        </>
                      ) : (
                        <>
                          <Gamepad2 className="h-4 w-4 mr-2" />
                          Play Now
                        </>
                      )}
                    </Button>
                    {gameCompleted === game.id && (
                      <div className="absolute inset-0 bg-green-500/10 border-2 border-green-500 rounded-lg flex items-center justify-center">
                        <div className="text-center space-y-2">
                          <CheckCircle2 className="h-12 w-12 text-green-500 mx-auto" />
                          <p className="font-bold text-green-600 dark:text-green-400">
                            +{game.points} Points Earned!
                          </p>
                        </div>
                      </div>
                    )}
                  </CardContent>
                </Card>
              );
            })}
          </div>

          {/* Mini Game Examples */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
            {/* Puzzle Game */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Puzzle className="h-5 w-5" />
                  Literary Puzzle
                </CardTitle>
                <CardDescription>
                  Solve word puzzles related to famous literature
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-muted rounded-lg">
                  <p className="text-sm font-medium mb-2">Question:</p>
                  <p className="text-sm">
                    Rearrange these letters to form a famous author's name:
                  </p>
                  <div className="mt-4 flex gap-2 flex-wrap">
                    {['H', 'E', 'M', 'I', 'N', 'G', 'W', 'A', 'Y'].map(
                      (letter, idx) => (
                        <Button
                          key={idx}
                          variant="outline"
                          size="sm"
                          className="h-10 w-10"
                        >
                          {letter}
                        </Button>
                      )
                    )}
                  </div>
                </div>
                <Button className="w-full">Check Answer</Button>
              </CardContent>
            </Card>

            {/* Quiz Game */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="h-5 w-5" />
                  Author Quiz
                </CardTitle>
                <CardDescription>
                  Test your knowledge of famous authors
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="p-4 bg-muted rounded-lg space-y-3">
                  <p className="text-sm font-medium">Question 1 of 5:</p>
                  <p className="text-sm">
                    Who wrote "1984"?
                  </p>
                  <div className="space-y-2 mt-4">
                    {['George Orwell', 'Aldous Huxley', 'Ray Bradbury', 'J.D. Salinger'].map(
                      (option) => (
                        <Button
                          key={option}
                          variant="outline"
                          className="w-full justify-start"
                        >
                          {option}
                        </Button>
                      )
                    )}
                  </div>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-muted-foreground">Score: 0/5</span>
                  <Button size="sm">Next Question</Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="qr-scanner" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <QrCode className="h-5 w-5" />
                QR Code Scanner
              </CardTitle>
              <CardDescription>
                Scan QR codes from magazines to unlock exclusive content and earn
                points
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <label htmlFor="qr-input" className="text-sm font-medium">
                  Enter QR Code
                </label>
                <div className="flex gap-2">
                  <Input
                    id="qr-input"
                    placeholder="Paste QR code or scan with camera"
                    value={qrCode}
                    onChange={(e) => setQrCode(e.target.value)}
                  />
                  <Button>
                    <QrCode className="h-4 w-4 mr-2" />
                    Scan
                  </Button>
                </div>
                <p className="text-xs text-muted-foreground">
                  In a real implementation, this would use a camera to scan QR
                  codes
                </p>
              </div>

              {qrCode && (
                <Card className="bg-muted">
                  <CardContent className="pt-6">
                    <div className="space-y-2">
                      <p className="text-sm font-medium">QR Code Detected:</p>
                      <p className="text-sm text-muted-foreground font-mono">
                        {qrCode}
                      </p>
                      <Button size="sm" className="mt-4">
                        Claim Reward
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )}

              <div className="p-4 bg-muted rounded-lg">
                <p className="text-sm font-medium mb-2">How it works:</p>
                <ul className="text-sm text-muted-foreground space-y-1 list-disc list-inside">
                  <li>Find QR codes in our magazine issues</li>
                  <li>Scan or enter the code here</li>
                  <li>Unlock exclusive content and earn points</li>
                  <li>Collect badges for scanning multiple codes</li>
                </ul>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="badges" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Trophy className="h-5 w-5" />
                Your Badges
              </CardTitle>
              <CardDescription>
                Achievements earned through games and challenges
              </CardDescription>
            </CardHeader>
            <CardContent>
              {currentUser && currentUser.badges.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {currentUser.badges.map((badgeId) => {
                    const badge = badges.find((b) => b.id === badgeId);
                    if (!badge) return null;
                    return (
                      <Card key={badgeId} className="border-2">
                        <CardContent className="pt-6">
                          <div className="flex items-start gap-4">
                            <div
                              className={`${badge.color} text-white rounded-full p-4 text-3xl`}
                            >
                              {badge.icon}
                            </div>
                            <div className="flex-1">
                              <h3 className="font-semibold text-lg">
                                {badge.name}
                              </h3>
                              <p className="text-sm text-muted-foreground mt-1">
                                {badge.description}
                              </p>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    );
                  })}
                </div>
              ) : (
                <p className="text-muted-foreground text-center py-8">
                  No badges earned yet. Play games and complete challenges to
                  unlock achievements!
                </p>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
