import getSongs from "@/actions/getSongs";
import Header from "@/components/Header";
import ListItem from "@/components/ListItems";
import PageContent from "./components/PageContent";
import { asset } from "@/libs/asset";


export default async function Home() {
  const songs = await getSongs();
  return (
    <div className="
     bg-neutral-900
     rounded-lg
     h-full
     w-full
     overflow-hidden
     overflow-y-auto
    ">
      <Header>
        <div className="mb-2 pulse-home">
          <h1
          className="
           text-white
           text-3xl
           font-semibold
           "
          >
            Your music
          </h1>
        <div
         className="
         grid
         grid-cols-1
         sm:grid-cols-2
         xl:grid-cols-3
         2xl:grid-cols-4
         gap-3
         mt-4
         "
        >
          <ListItem 
          image={asset("/images/liked.png")}
          name="Liked Songs"
          href="liked"
          />
        </div>
        </div>
      </Header>
      <section className="mt-2 mb-7 px-6 pulse-library">
        <div className="flex justify-between items-center">
          <h2 className="text-white text-2xl font-semibold">
            Newest Songs
          </h2>
          <span className="text-sm text-neutral-300">{songs.length} {songs.length === 1 ? "track" : "tracks"}</span>
        </div>
        <div>
          <PageContent songs={songs} />
        </div>
      </section>
      </div>
  );
}
