import {
    render,
    screen,
    within,
    waitFor,
    act
} from '@testing-library/react';

import {
    MemoryRouter,
    Routes,
    Route
} from 'react-router-dom';

import userEvent from '@testing-library/user-event';

import Home from '../pages/Home';
import { getAllRestaurants } from '../../src/services/restaurantService';
import type { Restaurant } from '../types/Restaurant';

const mockRestaurants: Restaurant[] = [
    {
        id: 1,
        name: "Smash Club",
        cuisine: "American",
        category: "Burgers",
        rating: 4.5,
        deliveryMin: 25,
        deliveryMax: 35,
        deliveryFee: 2.49,
        image: "/images/smash-club.jpg"
    },
    {
        id: 2,
        name: "Ember & Dough",
        cuisine: "Italian",
        category: "Pizza",
        rating: 4.9,
        deliveryMin: 30,
        deliveryMax: 40,
        deliveryFee: 1.99,
        image: "/images/ember-dough.jpg"
    },
    {
        id: 3,
        name: "Midnight Ramen",
        cuisine: "Japanese",
        category: "Ramen",
        rating: 4.7,
        deliveryMin: 15,
        deliveryMax: 25,
        deliveryFee: 2.99,
        image: "/images/midnight-ramen.jpg"
    },
    {
        id: 4,
        name: "Taco House",
        cuisine: "Mexican",
        category: "Tacos",
        rating: 4.2,
        deliveryMin: 10,
        deliveryMax: 20,
        deliveryFee: 1.49,
        image: "/images/taco-house.jpg"
    },
    {
        id: 5,
        name: "Golden Wok",
        cuisine: "Chinese",
        category: "Chinese",
        rating: 4.8,
        deliveryMin: 20,
        deliveryMax: 30,
        deliveryFee: 2.49,
        image: "/images/golden-wok.jpg"
    }
];

jest.mock("../../src/services/restaurantService");

beforeEach(() => {
    localStorage.clear();
    jest.resetAllMocks();

    (getAllRestaurants as jest.Mock).mockResolvedValue([]);
});

describe('Home page', () => {

    test('Explore restaurants link should appear', async () => {
        (getAllRestaurants as jest.Mock).mockResolvedValue([]);
        render(
            <MemoryRouter>
                <Home />
            </MemoryRouter>
        );

        const linkElement = await screen.findByRole('link', {
            name: /explore restaurants/i
        });

        expect(linkElement).toBeInTheDocument();
        expect(linkElement).toHaveAttribute('href', '/restaurants');
    });


    test('Home should display two View all links', () => {
        render(
            <MemoryRouter>
                <Home />
            </MemoryRouter>
        );

        const links = screen.getAllByRole('link', {
            name: /view all/i
        });

        expect(links.length).toBe(2);
    });

    test('Find your next meal link should appear', () => {
        render(
            <MemoryRouter>
                <Home/>
            </MemoryRouter>
        );

        const linkElement = screen.getByRole('link', {
            name: /find your next meal/i
        })

        expect(linkElement).toBeInTheDocument();
        expect(linkElement).toHaveAttribute('href', '/restaurants')
    })

    test('Home should display only three top-rated restaurants', async () => {

        (getAllRestaurants as jest.Mock)
            .mockResolvedValue(mockRestaurants);

        render(
            <MemoryRouter>
                <Home />
            </MemoryRouter>
        );

        const section = screen.getByRole('region', {
            name: /brooklyn favorites/i
        });

        const restaurantCards = await within(section)
            .findAllByRole('link', {
                name: /smash club|ember & dough|midnight ramen|taco house|golden wok/i
            });

        expect(restaurantCards).toHaveLength(3);
    });

    test('Home should display top-rated restaurants in descending order', async () => {

        (getAllRestaurants as jest.Mock)
            .mockResolvedValue(mockRestaurants);

        render(
            <MemoryRouter>
                <Home />
            </MemoryRouter>
        );

        const section = screen.getByRole('region', {
            name: /brooklyn favorites/i
        });

        const restaurantCards = await within(section)
            .findAllByRole('link', {
                name: /smash club|ember & dough|midnight ramen|taco house|golden wok/i
            });

        expect(restaurantCards).toHaveLength(3);

        expect(restaurantCards[0]).toHaveTextContent('Ember & Dough');
        expect(restaurantCards[0]).toHaveTextContent('4.9');
        expect(restaurantCards[0]).toHaveAttribute('href', '/restaurants/2');

        expect(restaurantCards[1]).toHaveTextContent('Golden Wok');
        expect(restaurantCards[1]).toHaveTextContent('4.8');
        expect(restaurantCards[1]).toHaveAttribute('href', '/restaurants/5');

        expect(restaurantCards[2]).toHaveTextContent('Midnight Ramen');
        expect(restaurantCards[2]).toHaveTextContent('4.7');
        expect(restaurantCards[2]).toHaveAttribute('href', '/restaurants/3');

    });

    test('Home should display fastest delivery restaurants in ascending order', async () => {

        (getAllRestaurants as jest.Mock)
            .mockResolvedValue(mockRestaurants);

        render(
            <MemoryRouter>
                <Home />
            </MemoryRouter>
        );


        const section = screen.getByRole('region', {
            name: /Good food/i
        });

        const restaurantCards = await within(section)
            .findAllByRole('link', {
                name: /smash club|ember & dough|midnight ramen|taco house|golden wok/i
            });


        expect(restaurantCards).toHaveLength(3);

        expect(restaurantCards[0]).toHaveTextContent('Taco House');
        expect(restaurantCards[0]).toHaveTextContent('10');
        expect(restaurantCards[0]).toHaveAttribute('href', '/restaurants/4');

        expect(restaurantCards[1]).toHaveTextContent('Midnight Ramen');
        expect(restaurantCards[1]).toHaveTextContent('15');
        expect(restaurantCards[1]).toHaveAttribute('href', '/restaurants/3');

        expect(restaurantCards[2]).toHaveTextContent('Golden Wok');
        expect(restaurantCards[2]).toHaveTextContent('20');
        expect(restaurantCards[2]).toHaveAttribute('href', '/restaurants/5');

    });

    test('View all links should have the correct sorting parameters', () => {

        render(
            <MemoryRouter>
                <Home />
            </MemoryRouter>
        );

        const topRatedSection = screen.getByRole('region', {
            name: /brooklyn favorites/i
        });

        const fastestSection = screen.getByRole('region', {
            name: /good food/i
        });

        const topRatedLink = within(topRatedSection).getByRole('link', {
            name: /view all/i
        });

        const fastestLink = within(fastestSection).getByRole('link', {
            name: /view all/i
        });

        expect(topRatedLink).toHaveAttribute(
            'href', '/restaurants?sort=rating'
        );

        expect(fastestLink).toHaveAttribute(
            'href', '/restaurants?sort=time'
        );
    });

    test('View all links should have the correct sorting parameters', async () => {

        // Arrange
        render(
            <MemoryRouter>
                <Home />
            </MemoryRouter>
        );

        // Act
        const topRatedSection = screen.getByRole('region', {
            name: /brooklyn favorites/i
        });

        const fastestSection = screen.getByRole('region', {
            name: /good food/i
        });

        const topRatedLink = within(topRatedSection)
            .getByRole('link', {
                name: /view all/i
            });

        const fastestLink = within(fastestSection)
            .getByRole('link', {
                name: /view all/i
            });

        // Assert
        expect(topRatedLink).toHaveAttribute(
            'href', '/restaurants?sort=rating'
        );

        expect(fastestLink).toHaveAttribute(
            'href', '/restaurants?sort=time'
        );

        expect(screen.getAllByRole('link', {
            name: /view all/i
        })).toHaveLength(2);

        await act(async () => {});
    });

    test('Home should handle a failed restaurant API request', async () => {

        // Arrange
        const error = new Error('Network error');

        const consoleSpy = jest
            .spyOn(console, 'error')
            .mockImplementation(() => {});

        (getAllRestaurants as jest.Mock)
            .mockRejectedValue(error);

        try {
            render(
                <MemoryRouter>
                    <Home />
                </MemoryRouter>
            );

            // Act
            await waitFor(() => {
                expect(consoleSpy).toHaveBeenCalledWith(
                    'Error loading restaurants:',
                    error
                );
            });

            const topRatedSection = screen.getByRole('region', {
                name: /brooklyn favorites/i
            });

            const fastestSection = screen.getByRole('region', {
                name: /good food/i
            });

            // Assert
            expect(within(topRatedSection)
                .getAllByRole('link')).toHaveLength(1);

            expect(within(fastestSection)
                .getAllByRole('link')).toHaveLength(1);

            expect(screen.getByRole('link', {
                name: /explore restaurants/i
            })).toBeInTheDocument();

        } finally {
            consoleSpy.mockRestore();
        }
    });

    test('Home should handle an empty restaurant array', async () => {

        // Arrange
        (getAllRestaurants as jest.Mock)
            .mockResolvedValue([]);

        await act(async () => {
            render(
                <MemoryRouter>
                    <Home />
                </MemoryRouter>
            );
        });

        // Act
        const topRatedSection = screen.getByRole('region', {
            name: /brooklyn favorites/i
        });

        const fastestSection = screen.getByRole('region', {
            name: /good food/i
        });

        const topRatedLinks = within(topRatedSection)
            .getAllByRole('link');

        const fastestLinks = within(fastestSection)
            .getAllByRole('link');

        // Assert
        expect(topRatedLinks).toHaveLength(1);
        expect(fastestLinks).toHaveLength(1);

        expect(topRatedLinks[0]).toHaveAttribute(
            'href', '/restaurants?sort=rating'
        );

        expect(fastestLinks[0]).toHaveAttribute(
            'href', '/restaurants?sort=time'
        );

        expect(screen.getByRole('link', {
            name: /find your next meal/i
        })).toBeInTheDocument();
    });

})
