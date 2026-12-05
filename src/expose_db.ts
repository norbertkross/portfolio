import {
  collection,
  doc,
  getDoc,
  getDocs,
  addDoc,
  query,
  where,
  limit,
} from "firebase/firestore/lite";
import { getDb } from "./firebase";
import { Blog } from "./pages/blogs/types";

function formatFirestoreDate(value: unknown): string | undefined {
  // Firestore Timestamp has a toDate() method. Some data may already be a string.
  if (value && typeof value === "object" && "toDate" in value) {
    const maybeTs = value as { toDate: () => Date };
    const d = maybeTs.toDate();
    if (d instanceof Date && !Number.isNaN(d.getTime())) {
      return d.toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
      });
    }
  }
  if (typeof value === "string") return value;
  return undefined;
}

interface Quote {
  id?: string;
  email: string;
  firstName: string;
  lastName: string;
  message: string;
  phone: string;
  service: string;
}

export const UserService = {
  async getQuoteMessages(): Promise<Quote[]> {
    const snapshot = await getDocs(collection(getDb(), "customer-quotes"));
    return snapshot.docs.map((doc) => ({
      id: doc.id,
      email: doc.data().email,
      firstName: doc.data().firstName,
      lastName: doc.data().lastName,
      message: doc.data().message,
      phone: doc.data().phone,
      service: doc.data().service || "",
    }));
  },

  async addQuote(quote: Omit<Quote, "id">): Promise<string> {
    const docRef = await addDoc(collection(getDb(), "customer-quotes"), quote);
    return docRef.id;
  },
};

function toBlog(docId: string, data: Record<string, unknown>): Blog {
  // Never let the document body override the Firestore document id.
  // Some docs may contain an `id` field used as a slug, which would break routing.
  const {
    id: legacyId,
    slug,
    createdAt,
    ...rest
  } = (data ?? {}) as Record<string, unknown>;

  const content = typeof rest.content === "string" ? rest.content : "";
  const title = typeof rest.title === "string" ? rest.title : undefined;
  const image_url =
    typeof rest.image_url === "string" ? rest.image_url : undefined;
  const author = typeof rest.author === "string" ? rest.author : undefined;
  const short_description =
    typeof rest.short_description === "string"
      ? rest.short_description
      : undefined;
  const tags = Array.isArray(rest.tags)
    ? (rest.tags.filter((t) => typeof t === "string") as string[])
    : undefined;

  // Prefer explicit `slug` field, otherwise keep legacy `id` field as slug.
  const resolvedSlug =
    typeof slug === "string"
      ? slug
      : typeof legacyId === "string"
      ? legacyId
      : undefined;

  return {
    id: docId,
    slug: resolvedSlug,
    createdAt: formatFirestoreDate(createdAt),
    content,
    title,
    image_url,
    author,
    short_description,
    tags,
  };
}

export const BlogService = {
  async getBlogs(): Promise<Blog[]> {
    const snapshot = await getDocs(collection(getDb(), "blogs"));
    return snapshot.docs.map((post) => toBlog(post.id, post.data()));
  },

  async getBlogByIdentifier(identifier: string): Promise<Blog | undefined> {
    const id = identifier.trim();
    if (!id) return undefined;

    const blogs = collection(getDb(), "blogs");
    if (!id.includes("/")) {
      const post = await getDoc(doc(blogs, id));
      if (post.exists()) return toBlog(post.id, post.data());
    }

    for (const field of ["slug", "id"]) {
      const snapshot = await getDocs(query(blogs, where(field, "==", id), limit(1)));
      const post = snapshot.docs[0];
      if (post) return toBlog(post.id, post.data());
    }

    return undefined;
  },
};
