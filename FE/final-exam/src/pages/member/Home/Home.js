import HeroContainer from "../../../containers/HeroContainer";
import BookListContainer from "../../../containers/BookListContainer";
import FeaturedBooksContainer from "../../../containers/FeaturedBooksContainer";

export default function Home() {
    return (
        <div className="home-page">
            <HeroContainer />
            <BookListContainer />
            <FeaturedBooksContainer />
        </div>
    );
}
