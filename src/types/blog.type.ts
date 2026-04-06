export interface BlogPost {
  id: string;
  title: string;
  content: string;
  thumbnail?: string | null;
  isFeature: boolean;
  status: "DRAFT" | "PUBLISH";
  tags: string[];
  views: number;
  createdAt: string;
  updatedAt: string;
  _count?: {
    comments: number;
  };
}




export interface BlogData {
  title: string
  content: string
  tags?: string[]
}
