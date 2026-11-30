export interface Author {
  id: string;
  username: string;
  firstName: string | null;
  secondName: string | null;
  profileImage: string | null;
}

export interface Post {
  id: number;
  title: string;
  content: string;
  image: string | null;
  authorId: string;
  likesCount: number;
  commentsCount: number;
  creationDate: string;
  modifiedDate: string;
  author: Author;
  likedByUsers: Pick<Author, 'id' | 'username'>[];
}
