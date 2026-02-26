import { Client, Account, Databases, Query, ID } from "appwrite";

console.log("Endpoint:", process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT);
console.log("Project ID:", process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID);

const DATABASE_ID = process.env.EXPO_PUBLIC_APPWRITE_DATABASE_ID!;
const COLLECTION_ID = process.env.EXPO_PUBLIC_APPWRITE_COLLECTION_ID!;

const client = new Client();

client
  .setEndpoint(process.env.EXPO_PUBLIC_APPWRITE_ENDPOINT!)
  .setProject(process.env.EXPO_PUBLIC_APPWRITE_PROJECT_ID!);

const database = new Databases(client)

export const account = new Account(client);
export const databases = new Databases(client);

export default client;

export const updateSearchCount = async (query: string, movie: Movie) => {

    try {
        // Check if a record of that search has already been stored
        const result = await database.listDocuments({
            databaseId: DATABASE_ID,
            collectionId: COLLECTION_ID,
            queries: [
                Query.equal('searchTerm', query)
            ],
        });

        console.log(result)

        // if a document is found increment the search field by 1 
        if (result.documents.length > 0) {
          const exixtingMovie = result.documents[0];

          await database.updateDocument({
            databaseId: DATABASE_ID,
            collectionId: COLLECTION_ID,
            documentId: exixtingMovie.$id,
            data: {
              count: exixtingMovie.count + 1,
            },
          });
        } else {
          // if no document is found create a new document in Appwrite database -> 1
          await database.createDocument({
            databaseId: DATABASE_ID,
            collectionId: COLLECTION_ID,
            documentId: ID.unique(),
            data: {
              searchTerm: query,
              movie_id: movie.id,
              count: 1,
              title: movie.title,
              poster_url: `https://image.tmdb.org/t/p/w500${movie.poster_path}`,
            },
          });
        }
        
    } catch (error) {
        console.log(error);
        throw error;
    }
    
}