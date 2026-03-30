"use client";

import React from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { AlertTriangleIcon, RefreshCwIcon } from "lucide-react";

interface Props {
  children: React.ReactNode;
}

interface State {
  hasError: boolean;
}

class PostFeedErrorBoundary extends React.Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError(): State {
    return { hasError: true };
  }

  componentDidCatch(error: Error, info: React.ErrorInfo) {
    console.error("[PostFeed Error]", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <Card>
          <CardContent className="pt-6 text-center space-y-4">
            <AlertTriangleIcon className="size-10 text-red-500 mx-auto" />
            <p className="font-medium">Failed to load posts</p>
            <p className="text-sm text-muted-foreground">
              There was a problem loading the content feed.
            </p>
            <Button
              variant="outline"
              onClick={() => this.setState({ hasError: false })}
              className="gap-2"
            >
              <RefreshCwIcon className="size-4" />
              Reload Feed
            </Button>
          </CardContent>
        </Card>
      );
    }

    return this.props.children;
  }
}

export default PostFeedErrorBoundary;
