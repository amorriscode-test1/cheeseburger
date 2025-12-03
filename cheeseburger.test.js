describe('Cheeseburger', () => {
  it('should have cheese', () => {
    const cheeseburger = {
      bun: true,
      patty: true,
      cheese: true,
      lettuce: true,
      tomato: true,
    };
    expect(cheeseburger.cheese).toBe(true);
  });

  it('should be delicious', () => {
    const isDelicious = (burger) => burger.cheese && burger.patty;
    const myBurger = { cheese: true, patty: true };
    expect(isDelicious(myBurger)).toBe(true);
  });

  it('should have the right number of ingredients', () => {
    const ingredients = ['bun', 'patty', 'cheese', 'lettuce', 'tomato', 'onion', 'pickles'];
    expect(ingredients.length).toBe(7);
  });

  it('should not be a cheeseburger without cheese', () => {
    const isCheeseburger = (burger) => burger.patty && burger.cheese;
    const plainBurger = { patty: true, cheese: false };
    const cheeseBurger = { patty: true, cheese: true };
    expect(isCheeseburger(plainBurger)).toBe(false);
    expect(isCheeseburger(cheeseBurger)).toBe(true);
  });
});
